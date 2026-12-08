import { Module } from '@nestjs/common';
import { ReadingListService } from './reading-list.service.js';
import { ReadingListController } from './reading-list.controller.js';

@Module({
  providers: [ReadingListService],
  controllers: [ReadingListController]
})
export class ReadingListModule {}
