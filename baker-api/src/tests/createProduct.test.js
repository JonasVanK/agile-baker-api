import AppDataSource from '../ormconfig';
import {productResolvers} from '../graphql/resolvers/productResolvers'

jest.mock('../ormconfig', () => ({
    getRepository: jest.fn(),
  }));
  jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('createProduct Mutation', () => {
  let mockRepository;
  let mockContext;

  beforeEach(() => {
    // Mock de repository met methoden
    mockRepository = {
      create: jest.fn(),
      save: jest.fn(),
    };

    // Stel de mock voor AppDataSource.getRepository in
    AppDataSource.getRepository.mockReturnValue(mockRepository);

    // Mock de context
    mockContext = {
      raw: {
        user: {
          isAdmin: true, // Default naar een admingebruiker
        },
      },
    };
  });

  it('should create a product successfully', async () => {
    // Stel een mock voor de repository
    mockRepository.create.mockReturnValue({
      product_name: 'Test Product',
      price: 10,
      image: 'test-image.jpg',
      day_of_week: 'monday',
    });
    mockRepository.save.mockResolvedValue({
      id: 1,
      product_name: 'Test Product',
      price: 10,
      image: 'test-image.jpg',
      day_of_week: 'monday',
    });

    const result = await productResolvers.Mutation.createProduct(
      undefined,
      {
        product: {
          product_name: 'Test Product',
          price: 10,
          image: 'test-image.jpg',
          day_of_week: 'monday',
        },
      },
      mockContext
    );

    expect(mockRepository.create).toHaveBeenCalledWith({
      product_name: 'Test Product',
      price: 10,
      image: 'test-image.jpg',
      day_of_week: 'monday',
    });
    expect(mockRepository.save).toHaveBeenCalled();
    expect(result).toEqual({
      id: 1,
      product_name: 'Test Product',
      price: 10,
      image: 'test-image.jpg',
      day_of_week: 'monday',
    });
  });

  it('should throw an error for invalid day of week', async () => {
    await expect(
        productResolvers.Mutation.createProduct(
        undefined,
        {
          product: {
            product_name: 'Test Product',
            price: 10,
            image: 'test-image.jpg',
            day_of_week: 'funday',
          },
        },
        mockContext
      )
    ).rejects.toThrow('Failed to create product, Invalid day of week');
  });

  it('should throw an error if user is not admin', async () => {
    mockContext.raw.user.isAdmin = false;

    await expect(
        productResolvers.Mutation.createProduct(
        undefined,
        {
          product: {
            product_name: 'Test Product',
            price: 10,
            image: 'test-image.jpg',
            day_of_week: 'monday',
          },
        },
        mockContext
      )
    ).rejects.toThrow('Failed to create product, you need to be admin or higher');
  });
});
