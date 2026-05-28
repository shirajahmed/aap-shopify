import { Module } from '@nestjs/common';
import { CartRecoveryController } from './cartrecovery.controller';
import { CartRecoveryService } from './cartrecovery.service';

@Module({
  controllers: [CartRecoveryController],
  providers: [CartRecoveryService],
  exports: [CartRecoveryService],
})
export class CartRecoveryModule {}
