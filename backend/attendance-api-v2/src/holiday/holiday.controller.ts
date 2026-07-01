import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';

import { HolidayService } from './holiday.service';
import { CreateHolidayDto } from './dto/create-holiday.dto';

@Controller('holidays')
export class HolidayController {

  constructor(
    private readonly holidayService:
      HolidayService,
  ) {}

  @Post()
  async create(
    @Body() createHolidayDto:
      CreateHolidayDto,
  ) {
    return await this.holidayService.create(
      createHolidayDto,
    );
  }

  @Get()
  async findAll() {
    return await this.holidayService.findAll();
  }
}