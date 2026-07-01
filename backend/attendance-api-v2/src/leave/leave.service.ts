import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Leave } from './leave.entity';
import { Employee } from '../employee/employee.entity';

@Injectable()
export class LeaveService {

  constructor(
    @InjectRepository(Leave)
    private readonly leaveRepository:
      Repository<Leave>,

    @InjectRepository(Employee)
    private readonly employeeRepository:
      Repository<Employee>,
  ) {}

  async create(createLeaveDto: any) {

    const leave =
      this.leaveRepository.create(
        createLeaveDto,
      );

    return await this.leaveRepository.save(
      leave,
    );
  }

  async findAll() {

    const leaves =
      await this.leaveRepository.find();

    const result: any[] = [];

    for (const leave of leaves) {

      const employee =
        await this.employeeRepository.findOne({
          where: {
            id: leave.employee_id,
          },
        });

      result.push({

        id: leave.id,

        employee_name: employee
          ? `${employee.first_name} ${employee.last_name}`
          : 'Unknown',

        leave_type: leave.leave_type,

        start_date: leave.start_date,

        end_date: leave.end_date,

        reason: leave.reason,

        status: leave.status,

        approved_at: leave.approved_at,

        created_at: leave.created_at,

      });
    }

    return result;
  }

  async findByEmployee(
    employeeId: string,
  ) {

    return await this.leaveRepository.find({
      where: {
        employee_id: employeeId,
      },
    });
  }

  async approve(id: string) {

    await this.leaveRepository.update(
      id,
      {
        status: 'APPROVED',
        approved_at: new Date(),
      },
    );

    return await this.leaveRepository.findOne({
      where: {
        id,
      },
    });
  }

  async reject(id: string) {

    await this.leaveRepository.update(
      id,
      {
        status: 'REJECTED',
        approved_at: new Date(),
      },
    );

    return await this.leaveRepository.findOne({
      where: {
        id,
      },
    });
  }

  async updateLeaveStatus(
    leaveId: string,
    status: string,
  ) {

    const leave =
      await this.leaveRepository.findOne({
        where: {
          id: leaveId,
        },
      });

    if (!leave) {

      return {
        message: 'Leave not found',
      };
    }

    leave.status = status;

    return await this.leaveRepository.save(
      leave,
    );
  }

  async getPendingLeaves() {

    return await this.leaveRepository.find({
      where: {
        status: 'PENDING',
      },
    });
  }
}