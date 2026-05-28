import { Module } from '@nestjs/common';
import { CodController } from './cod.controller';
import { CodService } from './cod.service';
import { CodRepository } from './cod.repository';

@Module({
  controllers: [CodController],
  providers: [CodService, CodRepository],
  exports: [CodService],
})
export class CodModule {}
