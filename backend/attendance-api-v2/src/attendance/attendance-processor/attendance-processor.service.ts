import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Employee } from '../../employee/employee.entity';
import { AttendanceEngineService } from '../attendance-engine/attendance-engine.service';
import { AttendanceRecord } from '../attendance-record.entity';
import { Roster } from '../../roster/roster.entity';

@Injectable()
export class AttendanceProcessorService {

  private readonly logger =
    new Logger(
      AttendanceProcessorService.name,
    );

  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepository:
      Repository<Employee>,

    @InjectRepository(Roster)
    private readonly rosterRepository:
      Repository<Roster>,

    @InjectRepository(AttendanceRecord)
    private readonly attendanceRepository:
      Repository<AttendanceRecord>,

    private readonly attendanceEngine:
      AttendanceEngineService,
  ) {}

  @Cron('*/1 * * * *')
  async handleCron() {

    this.logger.log(
      'Running Attendance Processor...',
    );

    const employees =
      await this.employeeRepository.find();

    for (const employee of employees) {

      const result =
        await this.attendanceEngine
          .determineStatus(employee.id);

      const today =
        new Date()
          .toISOString()
          .split('T')[0];

      const roster =
        await this.rosterRepository.findOne({
          where: {
            employee_id: employee.id,
            roster_date: today as any,
          },
        });
this.logger.log(
  `Employee ID: ${employee.id}`,
);

this.logger.log(
  `Today: ${today}`,
);

this.logger.log(
  `Roster Found: ${JSON.stringify(roster)}`,
);
      let complianceStatus =
        'NO_ROSTER';

      if (roster) {

        complianceStatus =
          roster.expected_status ===
          result.status
            ? 'COMPLIANT'
            : 'NON_COMPLIANT';
      }

      this.logger.log(
        `Employee ${employee.employee_code}`,
      );

      this.logger.log(
        `Status: ${result.status}`,
      );

      this.logger.log(
        `Compliance: ${complianceStatus}`,
      );

      const existingRecord =
        await this.attendanceRepository.findOne({
          where: {
            employee_id: employee.id,
            attendance_date: today as any,
          },
        });

      if (existingRecord) {

        existingRecord.status =
          result.status;

        existingRecord.office_minutes =
          result.office_minutes || 0;

        existingRecord.compliance_status =
          complianceStatus;

        await this.attendanceRepository.save(
          existingRecord,
        );

        this.logger.log(
          `Updated attendance for ${employee.employee_code}`,
        );

      } else {

        const attendance =
          this.attendanceRepository.create({
            employee_id: employee.id,
            attendance_date: today as any,
            status: result.status,
            office_minutes:
              result.office_minutes || 0,
            compliance_status:
              complianceStatus,
          });

        await this.attendanceRepository.save(
          attendance,
        );

        this.logger.log(
          `Created attendance for ${employee.employee_code}`,
        );
      }
    }
  }
}