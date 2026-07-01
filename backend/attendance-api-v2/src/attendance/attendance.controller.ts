import {
  Controller,
  Get,
  Param,
} from '@nestjs/common';

import { AttendanceService } from './attendance.service';
import { AttendanceEngineService } from './attendance-engine/attendance-engine.service';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { Request } from '@nestjs/common';

@Controller('attendance')
export class AttendanceController {

 constructor(
  private readonly attendanceService:
    AttendanceService,

  private readonly attendanceEngine:
    AttendanceEngineService,
) {}

  @Get('check-office/:employeeId')
  async checkOffice(
    @Param('employeeId')
    employeeId: string,
  ) {
    return await this.attendanceService
      .checkOffice(employeeId);
  }

  @Get('status/:employeeId')
  async getAttendanceStatus(
    @Param('employeeId')
    employeeId: string,
  ) {
    return await this.attendanceService
      .getAttendanceStatus(employeeId);
  }
  @Get('decision/:employeeId')
async decision(
  @Param('employeeId')
  employeeId: string,
) {
  return await this.attendanceEngine
    .determineStatus(employeeId);
}
@Get('today')
async today() {
  return await this.attendanceService
    .getTodayAttendance();
}
@Roles(
  'MANAGER',
  'ADMIN',
)
@UseGuards(
  AuthGuard('jwt'),
  RolesGuard,
)
@Get('dashboard')
async dashboard() {
  return await this.attendanceService
    .getDashboard();
}
//@Get('report/monthly')
//async monthlyReport() {
  //return await this.attendanceService
   // .getMonthlyReport();
//}
@UseGuards(AuthGuard('jwt'))
@Get('me')
async me(
  @Request() req,
) {
  console.log('USER:', req.user);

  return await this.attendanceService
    .getMyAttendance(
      req.user.employee_id,
    );
}
@Roles(
  'MANAGER',
  'ADMIN',
)
@UseGuards(
  AuthGuard('jwt'),
  RolesGuard,
)
@Get('team')
async team() {
  return await this.attendanceService
    .getTeamAttendance();
}
@Roles(
  'MANAGER',
  'ADMIN',
)
@UseGuards(
  AuthGuard('jwt'),
  RolesGuard,
)
@Get('compliance')
async compliance() {
  return await this.attendanceService
    .getComplianceDashboard();
}
}