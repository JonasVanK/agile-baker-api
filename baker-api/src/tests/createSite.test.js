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
          is_admin: true,
        },
      },
    };
  });


  it('should throw an authenticated error if user is not an admin', async () => {
    mockContext.raw.user.is_admin = false;

    await expect(
      siteResolvers.Mutation.createSite(
        undefined,
        { site: { name: 'Test Site' } },
        mockContext
      )
    ).rejects.toThrow('Failed to create site, admin permissions required');

    expect(mockRepository.findOneBy).not.toHaveBeenCalled();
    expect(mockRepository.create).not.toHaveBeenCalled();
    expect(mockRepository.save).not.toHaveBeenCalled();
  });
  it('should throw an authenticated error if user is not authenticated', async () => {
    mockContext.raw.user = null;

    await expect(
      siteResolvers.Mutation.createSite(
        undefined,
        { site: { name: 'Test Site' } },
        mockContext
      )
    ).rejects.toThrow('Failed to create site, user is not authenticated');
  });

});
