import { Controller, Get } from '@nestjs/common';
import { AnnouncementBarService } from './announcementbar.service';

// TODO: Add Shopify session token auth guard
@Controller('announcementbar')
export class AnnouncementBarController {
  constructor(private readonly service: AnnouncementBarService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
