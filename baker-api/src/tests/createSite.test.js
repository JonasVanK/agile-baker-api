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
    mockRepository = {
      create: jest.fn(),
      save: jest.fn(),
      findOneBy: jest.fn(),
    };

    AppDataSource.getRepository.mockReturnValue(mockRepository);

    mockContext = {
      raw: {
        user: {
          isAdmin: true,
        },
      },
    };
  });

  it('should create a site successfully', async () => {
    mockRepository.findOneBy.mockResolvedValue(null); 
    mockRepository.create.mockReturnValue({ name: 'Test Site' });
    mockRepository.save.mockResolvedValue({ id: 1, name: 'Test Site' });

    const result = await siteResolvers.Mutation.createSite(
      undefined,
      { site: { name: 'Test Site' } },
      mockContext
    );

    expect(mockRepository.findOneBy).toHaveBeenCalledWith({ name: 'Test Site' });
    expect(mockRepository.create).toHaveBeenCalledWith({ name: 'Test Site' });
    expect(mockRepository.save).toHaveBeenCalled();

    expect(result).toEqual({ id: 1, name: 'Test Site' });
  });

  it('should throw an error if site already exists', async () => {
    mockRepository.findOneBy.mockResolvedValue({ id: 1, name: 'Test Site' });

    await expect(
      siteResolvers.Mutation.createSite(
        undefined,
        { site: { name: 'Test Site' } },
        mockContext
      )
    ).rejects.toThrow('Failed to create site, site already exists');

    expect(mockRepository.create).not.toHaveBeenCalled();
    expect(mockRepository.save).not.toHaveBeenCalled();
  });

  it('should throw an error if user is not admin', async () => {
    mockContext.raw.user.isAdmin = false;

    await expect(
      siteResolvers.Mutation.createSite(
        undefined,
        { site: { name: 'Test Site' } },
        mockContext
      )
    ).rejects.toThrow('Failed to create site, you need to be admin or higher');

    expect(mockRepository.findOneBy).not.toHaveBeenCalled();
    expect(mockRepository.create).not.toHaveBeenCalled();
    expect(mockRepository.save).not.toHaveBeenCalled();
  });
});
