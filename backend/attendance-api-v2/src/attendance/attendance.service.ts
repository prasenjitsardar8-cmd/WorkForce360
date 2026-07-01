import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { GeoEvent } from '../geo-event/geo-event.entity';
import { OfficeLocation } from '../office-location/office-location.entity';
import { Employee } from '../employee/employee.entity';
import { AttendanceRecord } from './attendance-record.entity';
import { Leave } from '../leave/leave.entity';

@Injectable()
export class AttendanceService {

  constructor(
    @InjectRepository(GeoEvent)
    private readonly geoRepository:
      Repository<GeoEvent>,

    @InjectRepository(OfficeLocation)
    private readonly officeRepository:
      Repository<OfficeLocation>,
        @InjectRepository(AttendanceRecord)
  private readonly attendanceRepository:
    Repository<AttendanceRecord>,

  @InjectRepository(Employee)
  private readonly employeeRepository:
    Repository<Employee>,

    @InjectRepository(Leave)
private readonly leaveRepository:
  Repository<Leave>,
  ) {}

  calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ): number {

    const R = 6371000;

    const dLat =
      (lat2 - lat1) * Math.PI / 180;

    const dLon =
      (lon2 - lon1) * Math.PI / 180;

    const a =
      Math.sin(dLat / 2) *
      Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

    const c =
      2 *
      Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a),
      );

    return R * c;
  }

  async checkOffice(
    employeeId: string,
  ) {

    const latestEvent =
      await this.geoRepository.findOne({
        where: {
          employee_id: employeeId,
        },
        order: {
          captured_at: 'DESC',
        },
      });

    if (!latestEvent) {
      return {
        inside_office: false,
        message: 'No GPS records found',
      };
    }

    const office =
      await this.officeRepository.findOne({
        where: {},
      });

    if (!office) {
      return {
        inside_office: false,
        message: 'No office configured',
      };
    }

    const distance =
      this.calculateDistance(
        Number(latestEvent.latitude),
        Number(latestEvent.longitude),
        Number(office.latitude),
        Number(office.longitude),
      );

    return {
      employee_id: employeeId,
      office_name: office.office_name,
      distance_meters:
        Math.round(distance * 100) / 100,
      radius_meters:
        office.radius_meters,
      inside_office:
        distance <= office.radius_meters,
    };
  }
async getTodayAttendance() {

  const today =
    new Date().toISOString().split('T')[0];

  const records =
    await this.attendanceRepository.find({
      where: {
        attendance_date: today as any,
      },
    });

  const result: any[] = [];

  for (const record of records) {

    const employee =
      await this.employeeRepository.findOne({
        where: {
          id: record.employee_id,
        },
      });

    result.push({
      employee_code:
        employee?.employee_code,
      status:
        record.status,
      office_minutes:
        record.office_minutes,
    });
  }

  return result;
}
  async getAttendanceStatus(
    employeeId: string,
  ) {

    const events =
      await this.geoRepository.find({
        where: {
          employee_id: employeeId,
        },
      });

    const office =
      await this.officeRepository.findOne({
        where: {},
      });

    if (!office) {
      return {
        status: 'NO_OFFICE_CONFIGURED',
      };
    }

    let officeMinutes = 0;

    for (const event of events) {

      const distance =
        this.calculateDistance(
          Number(event.latitude),
          Number(event.longitude),
          Number(office.latitude),
          Number(office.longitude),
        );

      if (
        distance <= office.radius_meters
      ) {
        officeMinutes += 15;
      }
    }

    const status =
      officeMinutes >= 160
        ? 'WFO'
        : 'WFH';

    return {
      employee_id: employeeId,
      office_minutes: officeMinutes,
      required_minutes: 160,
      status,
    };
  }

async getDashboard() {

  const today =
    new Date().toISOString().split('T')[0];

  const records =
    await this.attendanceRepository.find({
      where: {
        attendance_date: today as any,
      },
    });

  const pendingLeaves =
    await this.leaveRepository.count({
      where: {
        status: 'PENDING',
      },
    });

  return {
    totalEmployees:
      records.length,

    wfo:
      records.filter(
        r => r.status === 'WFO',
      ).length,

    wfh:
      records.filter(
        r => r.status === 'WFH',
      ).length,

    leave:
      records.filter(
        r => r.status === 'LEAVE',
      ).length,

    holiday:
      records.filter(
        r => r.status === 'HOLIDAY',
      ).length,

    weekend:
      records.filter(
        r => r.status === 'WEEKEND',
      ).length,

    pendingLeaves,
  };
}
async getMyAttendance(
  employeeId: string,
) {

  const employee =
    await this.employeeRepository.findOne({
      where: {
        id: employeeId,
      },
    });

  if (!employee) {
    return {
      message:
        'Employee not found',
    };
  }

  const today =
    new Date()
      .toISOString()
      .split('T')[0];

  const record =
    await this.attendanceRepository.findOne({
      where: {
        employee_id:
          employeeId,
        attendance_date:
          today as any,
      },
    });

  return {
    employee_code:
      employee.employee_code,

    employee_name:
      `${employee.first_name} ${employee.last_name}`,

    today_status:
      record?.status ??
      'NOT_MARKED',

    office_minutes:
      record?.office_minutes ??
      0,
  };
}
async getTeamAttendance() {

  const today =
    new Date().toISOString().split('T')[0];

  const records =
    await this.attendanceRepository.find({
      where: {
        attendance_date: today as any,
      },
    });

  const result: any[] = [];

  for (const record of records) {

    const employee =
      await this.employeeRepository.findOne({
        where: {
          id: record.employee_id,
        },
      });

    result.push({
      employee_code:
        employee?.employee_code,

      employee_name:
        `${employee?.first_name} ${employee?.last_name}`,

      status:
        record.status,

      office_minutes:
        record.office_minutes,
    });
  }

  return result;
}
async getComplianceDashboard() {

  const today =
    new Date().toISOString().split('T')[0];

  const records =
    await this.attendanceRepository.find({
      where: {
        attendance_date: today as any,
      },
    });

  const result: any[] = [];

  for (const record of records) {

    const employee =
      await this.employeeRepository.findOne({
        where: {
          id: record.employee_id,
        },
      });

    result.push({
      employee_code:
        employee?.employee_code,

      employee_name:
        `${employee?.first_name} ${employee?.last_name}`,

      status:
        record.status,

      compliance_status:
        record.compliance_status,
    });
  }

  return result;
}
}