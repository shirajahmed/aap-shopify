import { Module } from '@nestjs/common';
import { AnnouncementBarController } from './announcementbar.controller';
import { AnnouncementBarService } from './announcementbar.service';

@Module({
  controllers: [AnnouncementBarController],
  providers: [AnnouncementBarService],
  exports: [AnnouncementBarService],
})
export class AnnouncementBarModule {}
