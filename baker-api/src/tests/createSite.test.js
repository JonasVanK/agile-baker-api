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

//   it('should create a site successfully', async () => {
//     mockRepository.findOneBy.mockResolvedValue(null);
//     mockRepository.create.mockReturnValue({ name: 'Test Site' });
//     mockRepository.save.mockResolvedValue({ id: 1, name: 'Test Site' });

//     const result = await siteResolvers.Mutation.createSite(
//       undefined,
//       { site: { name: 'Test Site' } },
//       mockContext
//     );

//     expect(mockRepository.findOneBy).toHaveBeenCalledWith({ name: 'Test Site' });
//     expect(mockRepository.create).toHaveBeenCalledWith({ name: 'Test Site' });
//     expect(mockRepository.save).toHaveBeenCalled();

//     expect(result).toEqual({ id: 1, name: 'Test Site' });
//   });
//   it('should throw a failed to create error if site already exists', async () => {
//     mockRepository.findOneBy.mockResolvedValue({ id: 1, name: 'Test Site' });

//     await expect(
//       siteResolvers.Mutation.createSite(
//         undefined,
//         { site: { name: 'Test Site' } },
//         mockContext
//       )
//     ).rejects.toThrow('Failed to create site, site already exists');

//     expect(mockRepository.create).not.toHaveBeenCalled();
//     expect(mockRepository.save).not.toHaveBeenCalled();
//   });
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
//   it('should throw an unexpected error for unexpected exceptions', async () => {
//     mockRepository.save.mockImplementation(() => {
//       throw new Error('Database connection failed');
//     });

//     await expect(
//       siteResolvers.Mutation.createSite(
//         undefined,
//         { site: { name: 'Test Site' } },
//         mockContext
//       )
//     ).rejects.toThrow('Failed to create site, unexpected error occurred');
//   });
});
