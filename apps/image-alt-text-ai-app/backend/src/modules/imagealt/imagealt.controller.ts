import { Controller, Get } from '@nestjs/common';
import { ImageAltService } from './imagealt.service';

// TODO: Add Shopify session token auth guard
@Controller('imagealt')
export class ImageAltController {
  constructor(private readonly service: ImageAltService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
