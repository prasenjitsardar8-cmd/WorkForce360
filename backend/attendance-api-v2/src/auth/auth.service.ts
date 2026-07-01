import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './user.entity';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {

constructor(
  @InjectRepository(User)
  private readonly userRepository:
    Repository<User>,

  private readonly jwtService:
    JwtService,
) {}

  async register(
    registerDto: RegisterDto,
  ) {

    const password_hash =
      await bcrypt.hash(
        registerDto.password,
        10,
      );

    const user =
      this.userRepository.create({
        username:
          registerDto.username,
        password_hash,
        role:
          registerDto.role,
        employee_id:
          registerDto.employee_id,
      });

    return await this.userRepository.save(
      user,
    );
  }

  async login(
  loginDto: LoginDto,
) {

  const user =
    await this.userRepository.findOne({
      where: {
        username:
          loginDto.username,
      },
    });

  if (!user) {
    return {
      message:
        'Invalid username or password',
    };
  }

  const validPassword =
    await bcrypt.compare(
      loginDto.password,
      user.password_hash,
    );

  if (!validPassword) {
    return {
      message:
        'Invalid username or password',
    };
  }

const payload = {
  sub: user.id,
  username: user.username,
  role: user.role,
  employee_id: user.employee_id,
};

  return {
    access_token:
      this.jwtService.sign(payload),
  };
}
}