import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { GeoEvent } from './geo-event.entity';

@Injectable()
export class GeoEventService {

  constructor(
    @InjectRepository(GeoEvent)
    private readonly geoRepository:
      Repository<GeoEvent>,
  ) {}

  async findAll() {
    return await this.geoRepository.find();
  }

  async create(createGeoDto: any) {
    const event =
      this.geoRepository.create(
        createGeoDto,
      );

    return await this.geoRepository.save(
      event,
    );
  }

  async findByEmployee(
    employeeId: string,
  ) {
    return await this.geoRepository.find({
      where: {
        employee_id: employeeId,
      },
      order: {
        captured_at: 'DESC',
      },
    });
  }
}