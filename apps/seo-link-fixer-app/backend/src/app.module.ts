import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SeoModule } from './modules/seo/seo.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SeoModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
