import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CodModule } from './modules/cod/cod.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CodModule,
    // TODO: Add WebhooksModule, BillingModule, AnalyticsModule
  ],
})
export class AppModule {}
