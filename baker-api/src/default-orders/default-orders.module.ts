import { Module } from '@nestjs/common';
import { DefaultOrdersController } from './default-orders.controller';
import { DefaultOrderService } from './default-orders.service';

@Module({
  controllers: [DefaultOrdersController],
  providers: [DefaultOrderService],
})
export class DefaultOrdersModule {}
