import { Controller, Get } from '@nestjs/common';
import { ReturnsService } from './returns.service';

// TODO: Add Shopify session token auth guard
@Controller('returns')
export class ReturnsController {
  constructor(private readonly service: ReturnsService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
