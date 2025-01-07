import { SiteAccessImplementation } from '../dataAccess/siteAccess';
import { defaultOrderAccess, orderAccess } from '../services/dependencyInjectionService';

jest.mock('../services/dependencyInjectionService', () => ({
  defaultOrderAccess: {
    defaultOrdersBySite: jest.fn(),
    deleteDefaultOrder: jest.fn(),
  },
  orderAccess: {
    updateSiteOfOrderToNull: jest.fn(),
  },
}));

describe('SiteAccessImplementation', () => {
  let siteRepository;
  let manager;
  let siteAccess;

  beforeEach(() => {
    siteRepository = {
      find: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
    };

    manager = {
      transaction: jest.fn(),
    };

    siteAccess = new SiteAccessImplementation(siteRepository, manager);
  });

  describe('sites', () => {
    it('should return a list of sites', async () => {
      const mockSites = [{ id: 1, name: 'Site 1' }];
      siteRepository.find.mockResolvedValue(mockSites);

      const result = await siteAccess.sites();

      expect(result).toEqual(mockSites);
      expect(siteRepository.find).toHaveBeenCalledTimes(1);
    });
  });

  describe('siteById', () => {
    it('should return a site by its id', async () => {
      const mockSite = { id: 1, name: 'Site 1' };
      siteRepository.findOne.mockResolvedValue(mockSite);

      const result = await siteAccess.siteById(1);

      expect(result).toEqual(mockSite);
      expect(siteRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('should return null if site not found', async () => {
      siteRepository.findOne.mockResolvedValue(null);

      const result = await siteAccess.siteById(999);

      expect(result).toBeNull();
      expect(siteRepository.findOne).toHaveBeenCalledWith({ where: { id: 999 } });
    });
  });

  describe('siteByName', () => {
    it('should return a site by its name', async () => {

      const mockSite = { id: 1, name: 'Site 1' };
      siteRepository.findOne.mockResolvedValue(mockSite);

      const result = await siteAccess.siteByName('Site 1');

      expect(result).toEqual(mockSite);
      expect(siteRepository.findOne).toHaveBeenCalledWith({ where: { name: 'Site 1' } });
    });

    it('should return null if site not found', async () => {
      siteRepository.findOne.mockResolvedValue(null);

      const result = await siteAccess.siteByName('Non-existing site');

      expect(result).toBeNull();
      expect(siteRepository.findOne).toHaveBeenCalledWith({ where: { name: 'Non-existing site' } });
    });
  });

  describe('createSite', () => {
    it('should create a new site if it does not already exist', async () => {
      const newSiteInput = { name: 'New Site' };
      siteRepository.findOne.mockResolvedValue(null);
      siteRepository.create.mockReturnValue(newSiteInput);
      siteRepository.save.mockResolvedValue(newSiteInput);

      const result = await siteAccess.createSite(newSiteInput);

      expect(result).toEqual(newSiteInput);
      expect(siteRepository.findOne).toHaveBeenCalledWith({ where: { name: newSiteInput.name } });
      expect(siteRepository.create).toHaveBeenCalledWith(newSiteInput);
      expect(siteRepository.save).toHaveBeenCalledWith(newSiteInput);
    });

    it('should throw an error if site already exists', async () => {
      const newSiteInput = { name: 'Existing Site' };
      siteRepository.findOne.mockResolvedValue({ name: 'Existing Site' });

      await expect(siteAccess.createSite(newSiteInput)).rejects.toThrow('Failed to create site, site already exists');
    });
  });

  describe('deleteSite', () => {
    it('should delete a site and associated orders', async () => {
     const mockSite = { id: 1, name: 'Site 1' };
        const mockOrders = [{ id: 1 }, { id: 2 }];
        siteRepository.findOne.mockResolvedValue(mockSite);
        siteRepository.delete.mockResolvedValue(undefined);
        defaultOrderAccess.defaultOrdersBySite.mockResolvedValue(mockOrders);
        defaultOrderAccess.deleteDefaultOrder.mockResolvedValue(undefined);
        orderAccess.updateSiteOfOrderToNull.mockResolvedValue(undefined);
        const transactionMock = jest.fn(async (cb) => await cb());
        manager.transaction = transactionMock;
        const result = await siteAccess.deleteSite(1);

        expect(result).toEqual(mockSite);
        expect(siteRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
        expect(defaultOrderAccess.defaultOrdersBySite).toHaveBeenCalledWith(1);
        expect(defaultOrderAccess.deleteDefaultOrder).toHaveBeenCalledTimes(mockOrders.length);
        expect(orderAccess.updateSiteOfOrderToNull).toHaveBeenCalledWith(1);
        expect(siteRepository.delete).toHaveBeenCalledWith(mockSite.id);
    });

    it('should throw an error if site not found', async () => {
        siteRepository.findOne.mockResolvedValue(null);

        const transactionMock = jest.fn(async (cb) => await cb());
        manager.transaction = transactionMock;

        await expect(siteAccess.deleteSite(999)).rejects.toThrow('Failed to delete site, site not found');
        expect(transactionMock).toHaveBeenCalled(); 
    });
  });

  describe('updateSite', () => {
    it('should successfully update a site with a valid id and name', async () => {
      const id = 1;
      const newName = 'Updated Site Name';
      const mockSite = { id, name: 'Old Site Name' };
      const updatedSite = { id, name: {newName} };
  
      siteRepository.findOne.mockResolvedValue(mockSite);
      siteRepository.save.mockResolvedValue(updatedSite);
  
      const result = await siteAccess.updateSite(id, {newName});
  
      expect(result).toEqual(updatedSite);
      expect(siteRepository.findOne).toHaveBeenCalledWith({ where: { id } });
      expect(siteRepository.save).toHaveBeenCalledWith({
        id: mockSite.id,
        name: updatedSite.name,
      });
    });
  
    it('should throw an error if the site does not exist', async () => {
      siteRepository.findOne.mockResolvedValue(null);
  
      await expect(siteAccess.updateSite(999, { name: 'Updated Site Name' }))
        .rejects.toThrow('Failed to update site, no site with id 999 exists');
  
      expect(siteRepository.findOne).toHaveBeenCalledWith({ where: { id: 999 } });
      expect(siteRepository.save).not.toHaveBeenCalled();
    });
  });
  
  
});
