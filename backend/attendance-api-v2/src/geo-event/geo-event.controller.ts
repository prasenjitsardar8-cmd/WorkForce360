import {
  Controller,
  Get,
  Post,
  Param,
  Body,
} from '@nestjs/common';

import { GeoEventService } from './geo-event.service';
import { CreateGeoEventDto } from './dto/create-geo-event.dto';

@Controller('geo-events')
export class GeoEventController {

  constructor(
    private readonly geoService:
      GeoEventService,
  ) {}

  @Get()
  async findAll() {
    return await this.geoService.findAll();
  }

  @Post()
  async create(
    @Body()
    createGeoDto:
      CreateGeoEventDto,
  ) {
    return await this.geoService.create(
      createGeoDto,
    );
  }

  @Get('employee/:id')
  async findByEmployee(
    @Param('id') id: string,
  ) {
    return await this.geoService.findByEmployee(
      id,
    );
  }
}