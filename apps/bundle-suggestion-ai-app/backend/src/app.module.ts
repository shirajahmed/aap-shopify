import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BundleModule } from './modules/bundle/bundle.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BundleModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
