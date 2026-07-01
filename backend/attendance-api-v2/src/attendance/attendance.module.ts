import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AttendanceController } from './attendance.controller';
import { AttendanceService } from './attendance.service';

import { GeoEvent } from '../geo-event/geo-event.entity';
import { OfficeLocation } from '../office-location/office-location.entity';
import { AttendanceRecord } from './attendance-record.entity';
import { AttendanceEngineService } from './attendance-engine/attendance-engine.service';
import { Leave } from '../leave/leave.entity';
import { Holiday } from '../holiday/holiday.entity';
import { AttendanceProcessorService } from './attendance-processor/attendance-processor.service';
import { ScheduleModule } from '@nestjs/schedule';
import { Employee } from '../employee/employee.entity';
import { Roster } from '../roster/roster.entity';

@Module({
  imports: [
    ScheduleModule.forRoot(),

    TypeOrmModule.forFeature([
  GeoEvent,
  OfficeLocation,
  AttendanceRecord,
  Leave,
  Holiday,
  Employee,
  Roster,
]),
  ],
  controllers: [
    AttendanceController,
  ],
  providers: [
    AttendanceService,
    AttendanceEngineService,
    AttendanceProcessorService,
  ],
})
export class AttendanceModule {}