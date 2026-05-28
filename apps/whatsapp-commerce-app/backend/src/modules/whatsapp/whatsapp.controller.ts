import { Controller, Get } from '@nestjs/common';
import { WhatsappService } from './whatsapp.service';

// TODO: Add Shopify session token auth guard
@Controller('whatsapp')
export class WhatsappController {
  constructor(private readonly service: WhatsappService) {}

  @Get('status')
  getStatus() {
    // TODO: Implement
    return { status: 'ok' };
  }
}
