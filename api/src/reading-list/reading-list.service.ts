import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ReadingListService {
  constructor(private prisma: PrismaService) {}

  async save(userId: number, resourceId: number) {
    const resource = await this.prisma.resource.findUnique({
      where: { id: resourceId },
    });
    if (!resource) throw new NotFoundException('Resource not found');

    return this.prisma.savedResource.upsert({
      where: { userId_resourceId: { userId, resourceId } },
      update: {},
      create: { userId, resourceId },
    });
  }

  findMine(userId: number) {
    return this.prisma.savedResource.findMany({
      where: { userId },
      include: { resource: true },
      orderBy: { savedAt: 'desc' },
    });
  }

  async setRead(userId: number, resourceId: number, isRead: boolean) {
    const { count } = await this.prisma.savedResource.updateMany({
      where: { userId, resourceId },
      data: { isRead },
    });
    if (!count) throw new NotFoundException('Not in your reading list');
    return { resourceId, isRead };
  }

  async remove(userId: number, resourceId: number) {
    const { count } = await this.prisma.savedResource.deleteMany({
      where: { userId, resourceId },
    });
    if (!count) throw new NotFoundException('Not in your reading list');
    return { removed: resourceId };
  }
}