import { DefaultOrderHasProductsAccessImplementation } from '../dataAccess/defaultOrdersHasProductsAccess'; // Adjust the path accordingly
import { Repository } from 'typeorm';
import { defaultOrderAccess, productAccess } from '../services/dependencyInjectionService';

jest.mock('typeorm', () => ({
  Repository: jest.fn().mockImplementation(() => ({
    delete: jest.fn(),
    create: jest.fn(),
    save: jest.fn()
  })),
}));
jest.mock('../services/dependencyInjectionService', () => ({
  productAccess: {
    productById: jest.fn(),
  },
  defaultOrderAccess: {
    defaultOrderById: jest.fn(),
  },
}));
describe('DefaultOrderHasProductsAccessImplementation', () => {
  let repository;
  let defaultOrderHasProductsAccess;

  beforeEach(() => {
    repository = new Repository();
    defaultOrderHasProductsAccess = new DefaultOrderHasProductsAccessImplementation(repository);
  });

  describe('deleteDefaultOrderHasProduct', () => {
    it('should call delete method of the repository with correct parameters', async () => {
      const defaultOrdersId = 123;

      await defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct(defaultOrdersId);

      expect(repository.delete).toHaveBeenCalledWith({ default_orders_id: defaultOrdersId });
    });

    it('should not throw an error when delete is successful', async () => {
      const defaultOrdersId = 123;

      repository.delete.mockResolvedValue(undefined);

      await expect(defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct(defaultOrdersId))
        .resolves.not.toThrow();
    });
  });
  describe('createOrderHasProduct', () => {
    it('should call create and save methods of the repository with correct parameters', async () => {
      const defaultOrderHasProductInput = {
        defaultOrderId: 123,
        productId: 456,
        amount: 2,
      };

      const createdProduct = {
        default_orders_id: 123,
        products_id: 456,
        amount: 2,
      };

      const savedProduct = { id: 1, ...createdProduct };
      productAccess.productById.mockResolvedValue({ id: 456, name: 'Product Name' });
      defaultOrderAccess.defaultOrderById.mockResolvedValue({ id: 123, name: 'Default Order' });
      repository.create.mockReturnValue(createdProduct);
      repository.save.mockResolvedValue(savedProduct);

      await defaultOrderHasProductsAccess.createOrderHasProduct(defaultOrderHasProductInput);

      expect(repository.create).toHaveBeenCalledWith({
        default_orders_id: defaultOrderHasProductInput.defaultOrderId,
        products_id: defaultOrderHasProductInput.productId,
        amount: defaultOrderHasProductInput.amount,
      });

      expect(repository.save).toHaveBeenCalledWith(createdProduct);
    });

    it('should not throw an error when create and save methods are successful', async () => {
      const defaultOrderHasProductInput = {
        defaultOrderId: 123,
        productId: 456,
        amount: 2,
      };

      const createdProduct = {
        default_orders_id: 123,
        products_id: 456,
        amount: 2,
      };
      productAccess.productById.mockResolvedValue({ id: 456, name: 'Product Name' });
      defaultOrderAccess.defaultOrderById.mockResolvedValue({ id: 123, name: 'Default Order' });
      repository.create.mockReturnValue(createdProduct);
      repository.save.mockResolvedValue(createdProduct);

      await expect(defaultOrderHasProductsAccess.createOrderHasProduct(defaultOrderHasProductInput))
        .resolves.not.toThrow();
    });

    it('should throw an error if save fails', async () => {
      const defaultOrderHasProductInput = {
        defaultOrderId: 123,
        productId: 456,
        amount: 2,
      };

      const createdProduct = {
        default_orders_id: 123,
        products_id: 456,
        amount: 2,
      };
      productAccess.productById.mockResolvedValue({ id: 456, name: 'Product Name' });
      defaultOrderAccess.defaultOrderById.mockResolvedValue({ id: 123, name: 'Default Order' });
      repository.create.mockReturnValue(createdProduct);
      repository.save.mockRejectedValue(new Error('Failed to save product'));

      await expect(defaultOrderHasProductsAccess.createOrderHasProduct(defaultOrderHasProductInput))
        .rejects.toThrow('Failed to save product');
    });
    it('should throw an error if default order does not exist', async () => {
      const defaultOrderHasProductInput = {
        defaultOrderId: 123,
        productId: 456,
        amount: 2,
      };

      productAccess.productById.mockResolvedValue({ id: 456 });
      defaultOrderAccess.defaultOrderById.mockResolvedValue(null);

      await expect(defaultOrderHasProductsAccess.createOrderHasProduct(defaultOrderHasProductInput))
        .rejects.toThrow('failed to create default order has product, default order with id 123 does not exist');
    });
    it('should throw an error if product does not exist', async () => {
      const defaultOrderHasProductInput = {
        defaultOrderId: 123,
        productId: 456,
        amount: 2,
      };

      productAccess.productById.mockResolvedValue(null);
      defaultOrderAccess.defaultOrderById.mockResolvedValue({ id: 123 });

      await expect(defaultOrderHasProductsAccess.createOrderHasProduct(defaultOrderHasProductInput))
        .rejects.toThrow('failed to create default order has product, product with id 456 does not exist');
    });
  });
});
