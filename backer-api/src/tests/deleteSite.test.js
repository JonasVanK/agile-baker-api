import AppDataSource from '../ormconfig';
import { siteResolvers } from '../graphql/resolvers/siteResolvers';

jest.mock('../ormconfig', () => ({
    getRepository: jest.fn(),
    manager: {
        transaction: jest.fn(),
    },
}));

describe('deleteSite Mutation', () => {
    let mockSiteRepository;
    let mockDefaultOrdersRepository;
    let mockContext;

    beforeEach(() => {
        jest.resetAllMocks();
        // Mock the repositories and their methods
        mockSiteRepository = {
            findOneBy: jest.fn(),
            delete: jest.fn(),
        };

        mockDefaultOrdersRepository = {
            find: jest.fn(),
            delete: jest.fn(),
        };

        // Mock AppDataSource.getRepository to return the mocked repositories
        AppDataSource.getRepository.mockReturnValueOnce(mockSiteRepository); // for sites
        AppDataSource.getRepository.mockReturnValueOnce(mockDefaultOrdersRepository); // for default_orders

        // Mock context
        mockContext = {
            raw: {
                user: {
                    isAdmin: true, // Default to admin user
                },
            },
        };

        // Mock the transaction method to execute the provided function
        AppDataSource.manager.transaction.mockImplementation(async (fn) => {
            return await fn({
                delete: jest.fn(),
                update: jest.fn(),
            });
        });
    });

    it('should delete a site successfully', async () => {
        // Mock repository behavior
        mockSiteRepository.findOneBy.mockResolvedValue({ id: 1, name: 'Test Site' });
        mockDefaultOrdersRepository.find.mockResolvedValue([{ id: 1, site: { id: 1 } }]); // Mock default orders related to the site

        // Call the resolver
        const result = await siteResolvers.Mutation.deleteSite(
            undefined,
            { id: 1 },
            mockContext
        );

        // Assert repository interactions
        expect(mockSiteRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
        expect(mockDefaultOrdersRepository.find).toHaveBeenCalledWith({
            where: { site: { id: 1 } },
        });
        expect(AppDataSource.manager.transaction).toHaveBeenCalled();

        // Assert the result
        expect(result).toEqual({ id: 1, name: 'Test Site' });
    });

    it('should throw an error if site does not exist', async () => {
        // Mock repository behavior
        mockSiteRepository.findOneBy.mockResolvedValue(null); // Site does not exist

        // Call the resolver and expect an error
        await expect(
            siteResolvers.Mutation.deleteSite(undefined, { id: 1 }, mockContext)
        ).rejects.toThrow('Failed to delete site, site not found');

        // Ensure that `delete` is not called
        expect(mockSiteRepository.delete).not.toHaveBeenCalled();
        expect(mockDefaultOrdersRepository.delete).not.toHaveBeenCalled();
    });

    it('should throw an error if user is not admin', async () => {
        // Change context to simulate a non-admin user
        mockContext.raw.user.isAdmin = false;
        // Call the resolver and expect an error
        await expect(
            siteResolvers.Mutation.deleteSite(undefined, { id: 1 }, mockContext)
        ).rejects.toThrow('Failed to delete site, you need to be admin or higher');

        // Ensure that `findOneBy`, `find`, `delete`, and `update` are not called
        expect(mockSiteRepository.findOneBy).not.toHaveBeenCalled();
        expect(mockDefaultOrdersRepository.find).not.toHaveBeenCalled();
        expect(AppDataSource.manager.transaction).not.toHaveBeenCalled();
    });

    it('should throw an unexpected error', async () => {
        // Simulate an unexpected error in the mutation
        mockSiteRepository.findOneBy.mockResolvedValueOnce(new Error('Unexpected error')); // Site exists
        mockDefaultOrdersRepository.find.mockResolvedValueOnce(new Error('Unexpected error')); // Default orders related to site
        mockDefaultOrdersRepository.delete.mockRejectedValueOnce(new Error('Unexpected error')); // Simulate an error in delete
    
        // Call the resolver and expect an error
        try {
            // Call the resolver and expect an error
            await siteResolvers.Mutation.deleteSite(undefined, { id: 1 }, mockContext);
          } catch (error) {
            console.log("Caught error:", error);  // Add logging to capture the error message
            // Ensure the error is the expected one
            expect(error.message).toBe('Failed to delete site, unexpected error occurred');
          }
    
        // Ensure repository and transaction methods are called
        expect(mockSiteRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
        expect(mockDefaultOrdersRepository.find).toHaveBeenCalledWith({
          where: { site: { id: 1 } },
        });
      });
});