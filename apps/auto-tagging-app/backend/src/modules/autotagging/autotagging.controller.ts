import { Controller, Get } from '@nestjs/common';
import { AutoTaggingService } from './autotagging.service';

// TODO: Add Shopify session token auth guard
@Controller('autotagging')
export class AutoTaggingController {
  constructor(private readonly service: AutoTaggingService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
