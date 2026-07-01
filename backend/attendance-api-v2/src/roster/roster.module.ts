import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Roster } from './roster.entity';
import { RosterService } from './roster.service';
import { RosterController } from './roster.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Roster,
    ]),
  ],
  controllers: [
    RosterController,
  ],
  providers: [
    RosterService,
  ],
})
export class RosterModule {}