import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('employees')
export class EmployeeController {
  constructor(
    private readonly employeeService: EmployeeService,
  ) {}

  @Get()
  async findAll() {
    return await this.employeeService.findAll();
  }

  @Post()
  async create(
    @Body() createEmployeeDto: CreateEmployeeDto,
  ) {
    return await this.employeeService.create(
      createEmployeeDto,
    );
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
  ) {
    return await this.employeeService.findOne(id);
  }

  @Delete(':id')
  async delete(
    @Param('id') id: string,
  ) {
    return await this.employeeService.delete(id);
  }
  @Put(':id')
async update(
  @Param('id') id: string,
  @Body() updateEmployeeDto: UpdateEmployeeDto,
) {
  return await this.employeeService.update(
    id,
    updateEmployeeDto,
  );
}
}