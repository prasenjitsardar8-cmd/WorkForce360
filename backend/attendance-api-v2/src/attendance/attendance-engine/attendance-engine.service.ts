import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Leave } from '../../leave/leave.entity';
import { Holiday } from '../../holiday/holiday.entity';
import { GeoEvent } from '../../geo-event/geo-event.entity';
import { OfficeLocation } from '../../office-location/office-location.entity';

@Injectable()
export class AttendanceEngineService {

constructor(
  @InjectRepository(Leave)
  private readonly leaveRepository:
    Repository<Leave>,

  @InjectRepository(Holiday)
  private readonly holidayRepository:
    Repository<Holiday>,

  @InjectRepository(GeoEvent)
  private readonly geoRepository:
    Repository<GeoEvent>,

  @InjectRepository(OfficeLocation)
  private readonly officeRepository:
    Repository<OfficeLocation>,
) {}
calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {

  const R = 6371000;

  const dLat =
    (lat2 - lat1) *
    Math.PI /
    180;

  const dLon =
    (lon2 - lon1) *
    Math.PI /
    180;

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
  async determineStatus(
  employeeId: string,
) {

  const approvedLeave =
    await this.leaveRepository.findOne({
      where: {
        employee_id: employeeId,
        status: 'APPROVED',
      },
    });

  if (approvedLeave) {
    return {
      employee_id: employeeId,
      status: 'LEAVE',
      leave_type:
        approvedLeave.leave_type,
      source:
        'LEAVE_ENGINE',
    };
  }

  const today =
    new Date().toISOString().split('T')[0];

  const holiday =
    await this.holidayRepository.findOne({
      where: {
        holiday_date: today as any,
      },
    });

  if (holiday) {
    return {
      employee_id: employeeId,
      status: 'HOLIDAY',
      holiday_name:
        holiday.holiday_name,
      source:
        'HOLIDAY_ENGINE',
    };
  }
  const day =
  new Date().getDay();

if (
  day === 0 ||
  day === 6
) {
  return {
    employee_id: employeeId,
    status: 'WEEKEND',
    source: 'WEEKEND_ENGINE',
  };
}

const office =
  await this.officeRepository.findOne({
    where: {},
  });

if (!office) {
  return {
    employee_id: employeeId,
    status: 'NO_OFFICE_CONFIGURED',
  };
}

const events =
  await this.geoRepository.find({
    where: {
      employee_id: employeeId,
    },
  });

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

if (officeMinutes >= 160) {
  return {
    employee_id: employeeId,
    office_minutes: officeMinutes,
    required_minutes: 160,
    status: 'WFO',
    source: 'GEOFENCE_ENGINE',
  };
}

return {
  employee_id: employeeId,
  office_minutes: officeMinutes,
  required_minutes: 160,
  status: 'WFH',
  source: 'GEOFENCE_ENGINE',
};
}}