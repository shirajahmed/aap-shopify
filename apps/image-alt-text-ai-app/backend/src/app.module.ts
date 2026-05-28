import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ImageAltModule } from './modules/imagealt/imagealt.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ImageAltModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
