import { Test, TestingModule } from '@nestjs/testing';
import { DefaultOrderService } from './default-orders.service';

describe('DefaultOrdersService', () => {
  let service: DefaultOrderService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DefaultOrderService],
    }).compile();

    service = module.get<DefaultOrderService>(DefaultOrderService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
