import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { GeoEvent } from './geo-event.entity';
import { GeoEventController } from './geo-event.controller';
import { GeoEventService } from './geo-event.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      GeoEvent,
    ]),
  ],
  controllers: [
    GeoEventController,
  ],
  providers: [
    GeoEventService,
  ],
})
export class GeoEventModule {}