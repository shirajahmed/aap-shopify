import { Controller, Get } from '@nestjs/common';
import { InventoryService } from './inventory.service';

// TODO: Add Shopify session token auth guard
@Controller('inventory')
export class InventoryController {
  constructor(private readonly service: InventoryService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
