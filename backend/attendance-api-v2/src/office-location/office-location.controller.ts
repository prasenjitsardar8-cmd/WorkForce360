import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';

import { OfficeLocationService } from './office-location.service';
import { CreateOfficeLocationDto } from './dto/create-office-location.dto';

@Controller('office-locations')
export class OfficeLocationController {

  constructor(
    private readonly officeService:
      OfficeLocationService,
  ) {}

  @Get()
  async findAll() {
    return await this.officeService.findAll();
  }

  @Post()
  async create(
    @Body()
    createOfficeDto:
      CreateOfficeLocationDto,
  ) {
    return await this.officeService.create(
      createOfficeDto,
    );
  }
}