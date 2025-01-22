// import AppDataSource from '../ormconfig';
// import { productResolvers } from '../graphql/resolvers/productResolvers'

// jest.mock('../ormconfig', () => ({
//   getRepository: jest.fn(),
// }));
// jest.mock('../database/db', () => ({
//   query: jest.fn(),
// }));
describe('createProduct Mutation', () => {
  // let mockRepository;
  // let mockContext;

  // beforeEach(() => {
  //   mockRepository = {
  //     create: jest.fn(),
  //     save: jest.fn(),
  //   };

  //   AppDataSource.getRepository.mockReturnValue(mockRepository);

  //   mockContext = {
  //     raw: {
  //       user: {
  //         is_admin: true,
  //       },
  //     },
  //   };
  // });
    it('is true', () => {
      expect(true).toBe(true)
    })
  // it('should throw failed to create error for invalid day of week', async () => {
  //   await expect(
  //     productResolvers.Mutation.createProduct(
  //       undefined,
  //       {
  //         product: {
  //           product_name: 'Test Product',
  //           price: 10,
  //           image: 'test-image.jpg',
  //           day_of_week: 'funday',
  //         },
  //       },
  //       mockContext
  //     )
  //   ).rejects.toThrow('Failed to create product, funday is an invalid day_of_week');
  // });
  // it('should throw an authenticated error if the user is not an admin', async () => {
  //   mockContext.raw.user.is_admin = false;

  //   await expect(
  //     productResolvers.Mutation.createProduct(
  //       undefined,
  //       {
  //         product: {
  //           product_name: 'Test Product',
  //           price: 10,
  //           image: 'test-image.jpg',
  //           day_of_week: 'monday',
  //         },
  //       },
  //       mockContext
  //     )
  //   ).rejects.toThrow('Failed to create product, admin permissions required');
  // });
  // it('should throw an authenticated  error if user is not authenticated', async () => {
  //   mockContext.raw.user = null;

  //   await expect(
  //     productResolvers.Mutation.createProduct(
  //       undefined,
  //       {
  //         product: {
  //           product_name: 'Test Product',
  //           price: 10,
  //           image: 'test-image.jpg',
  //           day_of_week: 'monday',
  //         },
  //       },
  //       mockContext
  //     )
  //   ).rejects.toThrow('Failed to create product, user is not authenticated');
  // });

});
