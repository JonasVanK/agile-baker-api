import { DefaultOrderHasProductsAccessImplementation } from '../dataAccess/defaultOrdersHasProductsAccess'; // Adjust the path accordingly
import { Repository } from 'typeorm';

jest.mock('typeorm', () => ({
  Repository: jest.fn().mockImplementation(() => ({
    delete: jest.fn(),
  })),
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
});
