import { OrderHasProductsAccessImplementation } from '../dataAccess/orderHasProductsAccess';
import { Repository } from 'typeorm';

jest.mock('typeorm', () => ({
  Repository: jest.fn().mockImplementation(() => ({
    create: jest.fn(),
    save: jest.fn(),
  })),
}));

describe('OrderHasProductsAccessImplementation', () => {
  let orderHasProductsRepository;
  let orderHasProductsAccess;

  beforeEach(() => {
    orderHasProductsRepository = new Repository();
    orderHasProductsAccess = new OrderHasProductsAccessImplementation(orderHasProductsRepository);
  });

  describe('createOrderHasProduct', () => {
    it('should create and save an order has product', async () => {
      const orderHasProductInput = {
        orderId: 1,
        productId: 2,
        amount: 3,
      };

      const mockCreatedOrderHasProduct = {
        orders_id: orderHasProductInput.orderId,
        products_id: orderHasProductInput.productId,
        amount: orderHasProductInput.amount,
      };

      orderHasProductsRepository.create.mockReturnValue(mockCreatedOrderHasProduct);
      orderHasProductsRepository.save.mockResolvedValue(mockCreatedOrderHasProduct);

      await orderHasProductsAccess.createOrderHasProduct(orderHasProductInput);

      expect(orderHasProductsRepository.create).toHaveBeenCalledWith({
        orders_id: orderHasProductInput.orderId,
        products_id: orderHasProductInput.productId,
        amount: orderHasProductInput.amount,
      });

      expect(orderHasProductsRepository.save).toHaveBeenCalledWith(mockCreatedOrderHasProduct);
    });

    it('should throw an error if save fails', async () => {
      const orderHasProductInput = {
        orderId: 1,
        productId: 2,
        amount: 3,
      };

      const mockCreatedOrderHasProduct = {
        orders_id: orderHasProductInput.orderId,
        products_id: orderHasProductInput.productId,
        amount: orderHasProductInput.amount,
      };

      orderHasProductsRepository.create.mockReturnValue(mockCreatedOrderHasProduct);

      orderHasProductsRepository.save.mockRejectedValue(new Error('Database error'));

      await expect(orderHasProductsAccess.createOrderHasProduct(orderHasProductInput)).rejects.toThrow('Database error');
    });
  });
});
