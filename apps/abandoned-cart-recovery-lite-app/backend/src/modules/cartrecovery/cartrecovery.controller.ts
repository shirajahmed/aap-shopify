import { Controller, Get } from '@nestjs/common';
import { CartRecoveryService } from './cartrecovery.service';

// TODO: Add Shopify session token auth guard
@Controller('cartrecovery')
export class CartRecoveryController {
  constructor(private readonly service: CartRecoveryService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
