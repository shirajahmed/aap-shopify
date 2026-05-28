import { Controller, Get } from '@nestjs/common';
import { ProfitLeakService } from './profitleak.service';

// TODO: Add Shopify session token auth guard
@Controller('profitleak')
export class ProfitLeakController {
  constructor(private readonly service: ProfitLeakService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
