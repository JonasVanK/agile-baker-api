import AppDataSource from '../ormconfig';
import { siteResolvers } from '../graphql/resolvers/siteResolvers';

jest.mock('../ormconfig', () => ({
  getRepository: jest.fn(),
}));
jest.mock('../database/db', () => ({
  query: jest.fn(),
}));
describe('createSite Mutation', () => {
  let mockRepository;
  let mockContext;

  beforeEach(() => {
    // Mock the repository with necessary methods
    mockRepository = {
      create: jest.fn(),
      save: jest.fn(),
      findOneBy: jest.fn(),
    };

    // Mock AppDataSource.getRepository to return the mocked repository
    AppDataSource.getRepository.mockReturnValue(mockRepository);

    // Mock context
    mockContext = {
      raw: {
        user: {
          isAdmin: true, // Default to admin user
        },
      },
    };
  });

  it('should create a site successfully', async () => {
    // Mock repository behavior
    mockRepository.findOneBy.mockResolvedValue(null); // Site does not already exist
    mockRepository.create.mockReturnValue({ name: 'Test Site' });
    mockRepository.save.mockResolvedValue({ id: 1, name: 'Test Site' });

    // Call the resolver
    const result = await siteResolvers.Mutation.createSite(
      undefined,
      { site: { name: 'Test Site' } },
      mockContext
    );

    // Assert repository interactions
    expect(mockRepository.findOneBy).toHaveBeenCalledWith({ name: 'Test Site' });
    expect(mockRepository.create).toHaveBeenCalledWith({ name: 'Test Site' });
    expect(mockRepository.save).toHaveBeenCalled();

    // Assert the result
    expect(result).toEqual({ id: 1, name: 'Test Site' });
  });

  it('should throw an error if site already exists', async () => {
    // Mock repository behavior
    mockRepository.findOneBy.mockResolvedValue({ id: 1, name: 'Test Site' });

    // Call the resolver and expect an error
    await expect(
      siteResolvers.Mutation.createSite(
        undefined,
        { site: { name: 'Test Site' } },
        mockContext
      )
    ).rejects.toThrow('Failed to create site, site already exists');

    // Ensure that `create` and `save` are not called
    expect(mockRepository.create).not.toHaveBeenCalled();
    expect(mockRepository.save).not.toHaveBeenCalled();
  });

  it('should throw an error if user is not admin', async () => {
    // Change context to simulate a non-admin user
    mockContext.raw.user.isAdmin = false;

    // Call the resolver and expect an error
    await expect(
      siteResolvers.Mutation.createSite(
        undefined,
        { site: { name: 'Test Site' } },
        mockContext
      )
    ).rejects.toThrow('Failed to create site, you need to be admin or higher');

    // Ensure that `findOneBy`, `create`, and `save` are not called
    expect(mockRepository.findOneBy).not.toHaveBeenCalled();
    expect(mockRepository.create).not.toHaveBeenCalled();
    expect(mockRepository.save).not.toHaveBeenCalled();
  });
});
