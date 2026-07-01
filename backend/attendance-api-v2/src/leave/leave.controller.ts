import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
} from '@nestjs/common';

import { LeaveService } from './leave.service';
import { CreateLeaveDto } from './dto/create-leave.dto';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller('leaves')
export class LeaveController {

  constructor(
    private readonly leaveService:
      LeaveService,
  ) {}

  @Post()
  async create(
    @Body() createLeaveDto: CreateLeaveDto,
  ) {
    return await this.leaveService.create(
      createLeaveDto,
    );
  }

  @Get()
  async findAll() {
    return await this.leaveService.findAll();
  }

  @Get('employee/:id')
  async findByEmployee(
    @Param('id') id: string,
  ) {
    return await this.leaveService.findByEmployee(
      id,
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
@Get('pending')
async pending() {
  return await this.leaveService
    .getPendingLeaves();
}
@Roles(
  'MANAGER',
  'ADMIN',
)
@UseGuards(
  AuthGuard('jwt'),
  RolesGuard,
)
@Put(':id/approve')
async approve(
  @Param('id') id: string,
) {
  return await this.leaveService.approve(id);
}

@Roles(
  'MANAGER',
  'ADMIN',
)
@UseGuards(
  AuthGuard('jwt'),
  RolesGuard,
)
@Put(':id/reject')
async reject(
  @Param('id') id: string,
) {
  return await this.leaveService.reject(id);
}
}