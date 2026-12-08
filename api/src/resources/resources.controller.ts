import { Body, Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CreateResourceDto } from './dto/create-resource.dto.js';
import { ResourcesService } from './resources.service.js';

@Controller('resources')
export class ResourcesController {
  constructor(private resourcesService: ResourcesService) {}

  @Post()
  @UseGuards(AuthGuard)
  create(@Req() req: { userId: number }, @Body() dto: CreateResourceDto) {
    return this.resourcesService.create(req.userId, dto);
  }

  @Get()
  findAll(@Query('search') search?: string, @Query('topic') topic?: string) {
    return this.resourcesService.findAll(search, topic);
  }

  @Get('recommended')
  @UseGuards(AuthGuard)
  recommend(@Req() req: {userId: number}){
    return this.resourcesService.recommend(req.userId);
  }
}