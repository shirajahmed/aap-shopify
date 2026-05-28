import { Module } from '@nestjs/common';
import { ImageAltController } from './imagealt.controller';
import { ImageAltService } from './imagealt.service';

@Module({
  controllers: [ImageAltController],
  providers: [ImageAltService],
  exports: [ImageAltService],
})
export class ImageAltModule {}
