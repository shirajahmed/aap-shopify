import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AnnouncementBarModule } from './modules/announcementbar/announcementbar.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AnnouncementBarModule,
    // TODO: Add WebhooksModule, BillingModule
  ],
})
export class AppModule {}
