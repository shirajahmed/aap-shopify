import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CartRecoveryModule } from './modules/cartrecovery/cartrecovery.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CartRecoveryModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
