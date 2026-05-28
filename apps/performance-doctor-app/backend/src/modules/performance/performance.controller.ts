import { Controller, Get } from '@nestjs/common';
import { PerformanceService } from './performance.service';

// TODO: Add Shopify session token auth guard
@Controller('performance')
export class PerformanceController {
  constructor(private readonly service: PerformanceService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
