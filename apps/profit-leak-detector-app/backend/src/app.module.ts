import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ProfitLeakModule } from './modules/profitleak/profitleak.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ProfitLeakModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
