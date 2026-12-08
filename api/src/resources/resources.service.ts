import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateResourceDto } from './dto/create-resource.dto.js';

@Injectable()
export class ResourcesService {
  constructor(private prisma: PrismaService) {}

  create(authorId: number, dto: CreateResourceDto) {
    return this.prisma.resource.create({ data: { ...dto, authorId } });
  }

  findAll(search?: string, topic?: string) {
    return this.prisma.resource.findMany({
      where: {
        title: search ? { contains: search, mode: 'insensitive' } : undefined,
        topic: topic ? { equals: topic, mode: 'insensitive' } : undefined,
      },
      include: { author: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}