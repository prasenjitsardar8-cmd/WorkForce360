import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OfficeLocation } from './office-location.entity';

@Injectable()
export class OfficeLocationService {

  constructor(
    @InjectRepository(OfficeLocation)
    private readonly officeRepository:
      Repository<OfficeLocation>,
  ) {}

  async findAll() {
    return await this.officeRepository.find();
  }

  async create(createOfficeDto: any) {
    const office =
      this.officeRepository.create(
        createOfficeDto,
      );

    return await this.officeRepository.save(
      office,
    );
  }
}