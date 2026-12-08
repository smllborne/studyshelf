import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateResourceDto } from './dto/create-resource.dto.js';
import { rankByTopic } from './rank.js';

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

  async recommend(userId: number) {
  const saved = await this.prisma.savedResource.findMany({
    where: { userId },
    include: { resource: { select: { topic: true } } },
  });

  const candidates = await this.prisma.resource.findMany({
    where: { savedBy: { none: { userId } } },
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
  });

  const topics = saved.map((s) => s.resource.topic);
  return rankByTopic(candidates, topics).slice(0, 5);
}
}