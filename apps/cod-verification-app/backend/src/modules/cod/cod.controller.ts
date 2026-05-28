import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CodService } from './cod.service';

/**
 * COD Verification API controller.
 * All routes require Shopify session token auth (TODO: add guard).
 */
@Controller('cod')
export class CodController {
  constructor(private readonly codService: CodService) {}

  @Get('rules')
  async getRules(@Param('merchantId') merchantId: string) {
    // TODO: Implement — return merchant's COD verification rules
    return { rules: [] };
  }

  @Post('rules')
  async createRule(@Body() dto: unknown) {
    // TODO: Implement — create a new COD verification rule
    return { created: true };
  }

  @Get('orders/:orderId/verify')
  async verifyOrder(@Param('orderId') orderId: string) {
    // TODO: Implement — run COD verification checks on an order
    return { verified: false, reason: 'Not implemented' };
  }
}
