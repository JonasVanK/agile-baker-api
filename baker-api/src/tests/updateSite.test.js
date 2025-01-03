import AppDataSource from '../ormconfig';
import { siteResolvers } from '../graphql/resolvers/siteResolvers';
import { query } from '../database/db';

jest.mock('../ormconfig', () => ({
  getRepository: jest.fn(),
}));

jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));

describe('updateSite Mutation', () => {
  let mockRepository
  let mockContext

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

  it('should throw an authenticated error if the user is not an admin', async () => {
    mockContext.raw.user.is_admin = false;

    await expect(
      siteResolvers.Mutation.updateSite(
        undefined,
        { id: 1, name: 'Updated Site Name' },
        mockContext
      )
    ).rejects.toThrow('Failed to update site, admin permissions required');
  });

  it('should throw an authenticated error if user is not authenticated', async () => {
    mockContext.raw.user = null;

    await expect(
      siteResolvers.Mutation.updateSite(
        undefined,
        { id: 1, name: 'Updated Site Name' },
        mockContext
      )
    ).rejects.toThrow('Failed to update site, user is not authenticated');
  });

  it('should return error when inputing invalid id', async () => {
    query.mockRejectedValue(new Error('Database query failed'));
    await expect(siteResolvers.Query.getSite(null, { id: -69 })).rejects.toThrow('-69 is an invalid id');
  });
});
