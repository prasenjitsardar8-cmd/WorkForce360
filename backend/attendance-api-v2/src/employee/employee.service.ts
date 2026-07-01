import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Employee } from './employee.entity';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) {}

  async findAll() {
    return await this.employeeRepository.find();
  }
async create(createEmployeeDto: any) {
  const employee =
    this.employeeRepository.create(createEmployeeDto);

  return await this.employeeRepository.save(employee);
}
async findOne(id: string) {
  return await this.employeeRepository.findOne({
    where: { id },
  });
}

async delete(id: string) {
  return await this.employeeRepository.delete(id);
}
async update(
  id: string,
  updateEmployeeDto: any,
) {
  await this.employeeRepository.update(
    id,
    updateEmployeeDto,
  );

  return await this.findOne(id);
}
}