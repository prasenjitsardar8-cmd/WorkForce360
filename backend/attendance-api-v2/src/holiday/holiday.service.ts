import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Holiday } from './holiday.entity';

@Injectable()
export class HolidayService {

  constructor(
    @InjectRepository(Holiday)
    private readonly holidayRepository:
      Repository<Holiday>,
  ) {}

  async create(createHolidayDto: any) {
    const holiday =
      this.holidayRepository.create(
        createHolidayDto,
      );

    return await this.holidayRepository.save(
      holiday,
    );
  }

  async findAll() {
    return await this.holidayRepository.find();
  }
}