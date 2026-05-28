import { Controller, Get } from '@nestjs/common';
import { SeoService } from './seo.service';

// TODO: Add Shopify session token auth guard
@Controller('seo')
export class SeoController {
  constructor(private readonly service: SeoService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
