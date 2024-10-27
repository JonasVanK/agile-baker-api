import { Test, TestingModule } from '@nestjs/testing';
import { DefaultOrdersController } from './default-orders.controller';
import { DefaultOrderService } from './default-orders.service';

describe('DefaultOrdersController', () => {
  let controller: DefaultOrdersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DefaultOrdersController],
      providers: [DefaultOrderService],
    }).compile();

    controller = module.get<DefaultOrdersController>(DefaultOrdersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
