import { Module } from '@nestjs/common';
import { ProfitLeakController } from './profitleak.controller';
import { ProfitLeakService } from './profitleak.service';

@Module({
  controllers: [ProfitLeakController],
  providers: [ProfitLeakService],
  exports: [ProfitLeakService],
})
export class ProfitLeakModule {}
