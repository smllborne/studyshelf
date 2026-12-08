import {
  Body, Controller, Delete, Get, Param, ParseIntPipe,
  Patch, Post, Req, UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { UpdateSavedDto } from './dto/update-saved.dto.js';
import { ReadingListService } from './reading-list.service.js';

@Controller('reading-list')
@UseGuards(AuthGuard)
export class ReadingListController {
  constructor(private readingList: ReadingListService) {}

  @Get()
  findMine(@Req() req: { userId: number }) {
    return this.readingList.findMine(req.userId);
  }

  @Post(':resourceId')
  save(
    @Req() req: { userId: number },
    @Param('resourceId', ParseIntPipe) id: number,
  ) {
    return this.readingList.save(req.userId, id);
  }

  @Patch(':resourceId')
  setRead(
    @Req() req: { userId: number },
    @Param('resourceId', ParseIntPipe) id: number,
    @Body() dto: UpdateSavedDto,
  ) {
    return this.readingList.setRead(req.userId, id, dto.isRead);
  }

  @Delete(':resourceId')
  remove(
    @Req() req: { userId: number },
    @Param('resourceId', ParseIntPipe) id: number,
  ) {
    return this.readingList.remove(req.userId, id);
  }
}