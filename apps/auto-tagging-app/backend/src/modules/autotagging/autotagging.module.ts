import { Module } from '@nestjs/common';
import { AutoTaggingController } from './autotagging.controller';
import { AutoTaggingService } from './autotagging.service';

@Module({
  controllers: [AutoTaggingController],
  providers: [AutoTaggingService],
  exports: [AutoTaggingService],
})
export class AutoTaggingModule {}
