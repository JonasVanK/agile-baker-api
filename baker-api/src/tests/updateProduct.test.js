import AppDataSource from '../ormconfig';
import { query } from '../database/db';
import { productResolvers } from '../graphql/resolvers/productResolvers';

jest.mock('../ormconfig', () => ({
  getRepository: jest.fn(),
}));

jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));

describe('updateProduct Mutation', () => {
  let mockRepository;
  let mockContext;

  beforeEach(() => {
    mockRepository = {
      save: jest.fn(),
    };

    AppDataSource.getRepository.mockReturnValue(mockRepository);

    mockContext = {
      raw: {
        user: {
          is_admin: true,
        },
      },
    };
  });

  it('should throw failed to update error for invalid day of week', async () => {
    await expect(
      productResolvers.Mutation.updateProduct(
        undefined,
        {
          product: {
            id: 1,
            product_name: 'Test Product',
            price: 10,
            image: 'test-image.jpg',
            day_of_week: 'funday',
          },
        },
        mockContext
      )
    ).rejects.toThrow('Failed to update product, funday is an invalid day_of_week');
  });

  it('should throw an authenticated error if the user is not an admin', async () => {
    mockContext.raw.user.is_admin = false;

    await expect(
      productResolvers.Mutation.updateProduct(
        undefined,
        {
          product: {
            id: 1,
            product_name: 'Test Product',
            price: 10,
            image: 'test-image.jpg',
            day_of_week: 'monday',
          },
        },
        mockContext
      )
    ).rejects.toThrow('Failed to update product, admin permissions required');
  });

  it('should throw an authenticated error if user is not authenticated', async () => {
    mockContext.raw.user = null;

    await expect(
      productResolvers.Mutation.updateProduct(
        undefined,
        {
          product: {
            id: 1,
            product_name: 'Test Product',
            price: 10,
            image: 'test-image.jpg',
            day_of_week: 'monday',
          },
        },
        mockContext
      )
    ).rejects.toThrow('Failed to update product, user is not authenticated');
  });

  it('should return error when inputing invalid id', async () => {
    query.mockRejectedValue(new Error('Database query failed'));
    await expect(productResolvers.Query.getProduct(null, { id: -69 })).rejects.toThrow('-69 is an invalid id');
  })
});
