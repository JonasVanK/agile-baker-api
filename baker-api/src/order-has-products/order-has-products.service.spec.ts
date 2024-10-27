import { Test, TestingModule } from '@nestjs/testing';
import { OrderHasProductService } from './order-has-products.service';

describe('OrderHasProductsService', () => {
  let service: OrderHasProductService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrderHasProductService],
    }).compile();

    service = module.get<OrderHasProductService>(OrderHasProductService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
