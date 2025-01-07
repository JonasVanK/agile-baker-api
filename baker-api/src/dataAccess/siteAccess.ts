import { EntityManager, Repository } from "typeorm";
import { sites } from "../entities/sitesEntity";
import { Site, SiteInput } from "../types";
import { SiteAccessInterface } from "./interfaces"
import { defaultOrderAccess, orderAccess } from "../services/dependencyInjectionService";

export class SiteAccessImplementation implements SiteAccessInterface {
    private siteRepository: Repository<sites>;
    private manager: EntityManager
    constructor(siteRepository: Repository<sites>, manager: EntityManager) {
        this.siteRepository = siteRepository
        this.manager = manager
    }
    sites = async (): Promise<Site[] | undefined> => {
        return await this.siteRepository.find()
    }
    siteById = async (id: number): Promise<Site | null> => {
        return await this.siteRepository.findOne({ where: { id } })
    }
    siteByName = async (name: string): Promise<Site | null> => {
        return await this.siteRepository.findOne({ where: { name } })
    }
    createSite = async (site: SiteInput): Promise<Site | undefined> => {
        const existingSite = await this.siteByName(site.name)

        if (existingSite) {
            throw new Error('Failed to create site, site already exists');
        }

        const newSite = this.siteRepository.create({
            name: site.name
        });

        return this.siteRepository.save(newSite);
    }
    deleteSite = async (id: number): Promise<Site | undefined> => {
        return await this.manager.transaction(async () => {
            const site = await this.siteById(id);
            if (!site) {
                throw new Error('Failed to delete site, site not found');
            }

            const defaultOrders = await defaultOrderAccess.defaultOrdersBySite(id)
            if (defaultOrders)
                for (const defaultOrder of defaultOrders) {
                    await defaultOrderAccess.deleteDefaultOrder(defaultOrder.id);
                }

            await orderAccess.updateSiteOfOrderToNull(id);
            await this.siteRepository.delete(site.id);

            return site;
        });
    }
    updateSite = async (id: number, newName: string): Promise<Site | undefined> => {
        const site = await this.siteById(id);
        if (!site) {
            throw new Error(`Failed to update site, no site with id ${id} exists`);
        }
    
        site.name = newName;
        return this.siteRepository.save(site);
    };

}