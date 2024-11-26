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

    it('should delete a site successfully', async () => {
        mockSiteRepository.findOneBy.mockResolvedValue({ id: 1, name: 'Test Site' });
        mockDefaultOrdersRepository.find.mockResolvedValue([{ id: 1, site: { id: 1 } }]);

        const result = await siteResolvers.Mutation.deleteSite(
            undefined,
            { id: 1 },
            mockContext
        );

        expect(mockSiteRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
        expect(mockDefaultOrdersRepository.find).toHaveBeenCalledWith({
            where: { site: { id: 1 } },
        });
        expect(AppDataSource.manager.transaction).toHaveBeenCalled();

        expect(result).toEqual({ id: 1, name: 'Test Site' });
    });
    it('should throw a failed to delete error if site does not exist', async () => {
        mockSiteRepository.findOneBy.mockResolvedValue(null);

        await expect(
            siteResolvers.Mutation.deleteSite(undefined, { id: 1 }, mockContext)
        ).rejects.toThrow('Failed to delete site, site not found');

        expect(mockSiteRepository.delete).not.toHaveBeenCalled();
        expect(mockDefaultOrdersRepository.delete).not.toHaveBeenCalled();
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
    it('should throw an unexpected error for unexpected exceptions', async () => {
        mockSiteRepository.findOneBy.mockResolvedValueOnce(new Error('Unexpected error'));
        mockDefaultOrdersRepository.find.mockResolvedValueOnce(new Error('Unexpected error'));
        mockDefaultOrdersRepository.delete.mockRejectedValueOnce(new Error('Unexpected error'));

        try {
            await siteResolvers.Mutation.deleteSite(undefined, { id: 1 }, mockContext);
        } catch (error) {
            expect(error.message).toBe('Failed to delete site, unexpected error occurred');
        }

        expect(mockSiteRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
        expect(mockDefaultOrdersRepository.find).toHaveBeenCalledWith({
            where: { site: { id: 1 } },
        });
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