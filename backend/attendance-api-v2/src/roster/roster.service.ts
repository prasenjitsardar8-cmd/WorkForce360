import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Roster } from './roster.entity';

@Injectable()
export class RosterService {

  constructor(
    @InjectRepository(Roster)
    private readonly rosterRepository:
      Repository<Roster>,
  ) {}

  async create(
    createRosterDto: any,
  ) {

    const roster =
      this.rosterRepository.create(
        createRosterDto,
      );

    return await this.rosterRepository.save(
      roster,
    );
  }

  async findAll() {

    return await this.rosterRepository.find({
      order: {
        roster_date: 'DESC',
      },
    });
  }
}