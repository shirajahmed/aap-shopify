import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PerformanceModule } from './modules/performance/performance.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PerformanceModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
