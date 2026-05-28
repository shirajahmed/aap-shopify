import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AutoTaggingModule } from './modules/autotagging/autotagging.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AutoTaggingModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
