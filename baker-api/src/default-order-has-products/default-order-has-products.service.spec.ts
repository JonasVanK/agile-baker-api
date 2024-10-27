import { Test, TestingModule } from '@nestjs/testing';
import { DefaultOrderHasProductService } from './default-order-has-products.service';

describe('DefaultOrderHasProductsService', () => {
  let service: DefaultOrderHasProductService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DefaultOrderHasProductService],
    }).compile();

    service = module.get<DefaultOrderHasProductService>(DefaultOrderHasProductService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
