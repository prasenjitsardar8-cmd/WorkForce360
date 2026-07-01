import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OfficeLocation } from './office-location.entity';
import { OfficeLocationController } from './office-location.controller';
import { OfficeLocationService } from './office-location.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OfficeLocation,
    ]),
  ],
  controllers: [
    OfficeLocationController,
  ],
  providers: [
    OfficeLocationService,
  ],
})
export class OfficeLocationModule {}