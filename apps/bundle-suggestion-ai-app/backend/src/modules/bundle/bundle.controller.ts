import { Controller, Get } from '@nestjs/common';
import { BundleService } from './bundle.service';

// TODO: Add Shopify session token auth guard
@Controller('bundle')
export class BundleController {
  constructor(private readonly service: BundleService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
