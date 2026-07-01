import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';

import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

import { RosterService } from './roster.service';

@Controller('rosters')
export class RosterController {

  constructor(
    private readonly rosterService:
      RosterService,
  ) {}

  @Roles(
    'MANAGER',
    'ADMIN',
  )
  @UseGuards(
    AuthGuard('jwt'),
    RolesGuard,
  )
  @Post()
  async create(
    @Body() body: any,
  ) {
    return await this.rosterService
      .create(body);
  }

  @Roles(
    'MANAGER',
    'ADMIN',
  )
  @UseGuards(
    AuthGuard('jwt'),
    RolesGuard,
  )
  @Get()
  async findAll() {
    return await this.rosterService
      .findAll();
  }
}