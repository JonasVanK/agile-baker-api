import AppDataSource from '../ormconfig';
import { siteResolvers } from '../graphql/resolvers/siteResolvers';

jest.mock('../ormconfig', () => ({
    getRepository: jest.fn(),
    manager: {
        transaction: jest.fn(),
    },
}));
jest.mock('../database/db', () => ({
    query: jest.fn(),
}));
describe('deleteSite Mutation', () => {
    let mockSiteRepository;
    let mockDefaultOrdersRepository;
    let mockContext;

    beforeEach(() => {
        jest.resetAllMocks();
        mockSiteRepository = {
            findOneBy: jest.fn(),
            delete: jest.fn(),
        };

        mockDefaultOrdersRepository = {
            find: jest.fn(),
            delete: jest.fn(),
        };

        AppDataSource.getRepository.mockReturnValueOnce(mockSiteRepository);
        AppDataSource.getRepository.mockReturnValueOnce(mockDefaultOrdersRepository);

        mockContext = {
            raw: {
                user: {
                    is_admin: true,
                },
            },
        };

        AppDataSource.manager.transaction.mockImplementation(async (fn) => {
            return await fn({
                delete: jest.fn(),
                update: jest.fn(),
            });
        });
    });


    it('should throw an authenticated error if user is not an admin', async () => {
        mockContext.raw.user.is_admin = false;
        await expect(
            siteResolvers.Mutation.deleteSite(undefined, { id: 1 }, mockContext)
        ).rejects.toThrow('Failed to delete site, admin permissions required');

        expect(mockSiteRepository.findOneBy).not.toHaveBeenCalled();
        expect(mockDefaultOrdersRepository.find).not.toHaveBeenCalled();
        expect(AppDataSource.manager.transaction).not.toHaveBeenCalled();
    });
    
    it('should throw an authenticated error if user is not authenticated', async () => {
        mockContext.raw.user = null;

        await expect(
            siteResolvers.Mutation.deleteSite(
                undefined,
                { site: { name: 'Test Site' } },
                mockContext
            )
        ).rejects.toThrow('Failed to delete site, user is not authenticated');
    });
});