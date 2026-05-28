import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ReturnsModule } from './modules/returns/returns.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ReturnsModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
