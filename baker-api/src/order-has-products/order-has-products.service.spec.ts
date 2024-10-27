import { Test, TestingModule } from '@nestjs/testing';
import { OrderHasProductsService } from './order-has-products.service';

describe('OrderHasProductsService', () => {
  let service: OrderHasProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrderHasProductsService],
    }).compile();

    service = module.get<OrderHasProductsService>(OrderHasProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
