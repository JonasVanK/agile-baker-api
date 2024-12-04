import { DefaultOrderAccessImplementation } from '../dataAccess/defaultOrderAccess';
import { Repository } from 'typeorm';
import { defaultOrderHasProductsAccess } from '../services/dependencyInjectionService';
import { WeekDay } from '../types/index';

jest.mock('typeorm', () => ({
  Repository: jest.fn().mockImplementation(() => ({
    find: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
  })),
}));

jest.mock('../services/dependencyInjectionService', () => ({
  defaultOrderHasProductsAccess: {
    deleteDefaultOrderHasProduct: jest.fn(),
  },
}));

describe('DefaultOrderAccessImplementation', () => {
  let defaultOrderRepository;
  let defaultOrderMapper;
  let defaultOrderAccess;

  beforeEach(() => {
    defaultOrderRepository = new Repository();
    defaultOrderMapper = {
      defaultOrdersMapper: jest.fn(),
      defaultOrderMapper: jest.fn(),
    };
    defaultOrderAccess = new DefaultOrderAccessImplementation(defaultOrderMapper, defaultOrderRepository);
  });

  describe('defaultOrdersBySite', () => {
    it('should fetch default orders by site and return mapped result', async () => {
      const siteId = 1;
      const mockOrders = [{ id: 1 }, { id: 2 }];
      const mappedOrders = [{ id: 1 }, { id: 2 }];

      defaultOrderRepository.find.mockResolvedValue(mockOrders);
      defaultOrderMapper.defaultOrdersMapper.mockReturnValue(mappedOrders);

      const result = await defaultOrderAccess.defaultOrdersBySite(siteId);

      expect(result).toEqual(mappedOrders);
      expect(defaultOrderRepository.find).toHaveBeenCalledWith({
        where: { site: { id: siteId } },
        relations: ['site', 'defaultOrderProducts', 'defaultOrderProducts.product'],
      });
      expect(defaultOrderMapper.defaultOrdersMapper).toHaveBeenCalledWith(mockOrders);
    });
  });

  describe('defaultOrdersByDayOfWeek', () => {
    it('should fetch default orders by day of the week and return mapped result', async () => {
      const weekDay = WeekDay.Monday;
      const numericValue = WeekDay[weekDay];
      const mockOrders = [{ id: 1 }, { id: 2 }];
      const mappedOrders = [{ id: 1 }, { id: 2 }];

      defaultOrderRepository.find.mockResolvedValue(mockOrders);

      defaultOrderMapper.defaultOrdersMapper.mockReturnValue(mappedOrders);

      const result = await defaultOrderAccess.defaultOrdersByDayOfWeek(weekDay);

      expect(result).toEqual(mappedOrders);
      expect(defaultOrderRepository.find).toHaveBeenCalledWith({
        where: { day_of_week: numericValue },
        relations: ['site', 'defaultOrderProducts', 'defaultOrderProducts.product'],
      });
      expect(defaultOrderMapper.defaultOrdersMapper).toHaveBeenCalledWith(mockOrders);
    });
  });

  describe('defaultOrderById', () => {
    it('should fetch default order by ID and return mapped result', async () => {
      const id = 1;
      const mockOrder = { id: 1 };
      const mappedOrder = { id: 1 };

      defaultOrderRepository.findOne.mockResolvedValue(mockOrder);

      defaultOrderMapper.defaultOrderMapper.mockReturnValue(mappedOrder);

      const result = await defaultOrderAccess.defaultOrderById(id);

      expect(result).toEqual(mappedOrder);
      expect(defaultOrderRepository.findOne).toHaveBeenCalledWith({
        where: { id },
        relations: ['site', 'defaultOrderProducts', 'defaultOrderProducts.product'],
      });
      expect(defaultOrderMapper.defaultOrderMapper).toHaveBeenCalledWith(mockOrder);
    });
    it('should not call the functions', async () => {
        const id = 1;
        const mappedOrder = { id: 1 };
  
        defaultOrderRepository.findOne.mockResolvedValue(undefined);
  
        defaultOrderMapper.defaultOrderMapper.mockReturnValue(mappedOrder);
  
        const result = await defaultOrderAccess.defaultOrderById(id);
  
        expect(result).toEqual(undefined);
        expect(defaultOrderMapper.defaultOrderMapper).not.toHaveBeenCalledWith();
      });
  });

  describe('deleteDefaultOrder', () => {
    it('should delete the default order and call deleteDefaultOrderHasProduct', async () => {
      const id = 1;

      defaultOrderRepository.delete.mockResolvedValue(undefined);
      defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct.mockResolvedValue(undefined);

      await defaultOrderAccess.deleteDefaultOrder(id);

      expect(defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct).toHaveBeenCalledWith(id);
      expect(defaultOrderRepository.delete).toHaveBeenCalledWith(id);
    });
  });
});
