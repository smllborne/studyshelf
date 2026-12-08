import { ConflictException, Injectable } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existing) throw new ConflictException('Email already registered');

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: { name: dto.name, email: dto.email, passwordHash },
    });
    return { id: user.id, name: user.name, email: user.email };

    
  }
  async login(dto: LoginDto){
    const user = await this.prisma.user.findUnique({
      where:{email:dto.email},
    });
    const valid = user && (await bcrypt.compare(dto.password, user.passwordHash));
    if(!user || ! valid){
      throw new UnauthorizedException('Invalid credentials');

    }
    
    return { accessToken: await this.jwt.signAsync({sub: user.id})};
  }
}