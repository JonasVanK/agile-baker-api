import { Repository } from "typeorm";
import { sites } from "../entities/sitesEntity";
import { Site, SiteInput } from "../types";
import { SiteAccessInterface } from "./interfaces"

export class SiteAccessImplementation implements SiteAccessInterface {
    private repository: Repository<sites>;
    constructor(repository: Repository<sites>) {
        this.repository = repository
    }
    sites = async (): Promise<Site[] | undefined> => {
        return await this.repository.find()
    }
    siteById = async (id: number): Promise<Site | null> => {
        return await this.repository.findOne({ where: { id } })
    }
    siteByName = async (name:string): Promise<Site|null> =>{
        return await this.repository.findOne({where:{name}})
    }
    createSite = async (site: SiteInput): Promise<Site | undefined> => {
        const existingSite = await this.siteByName(site.name)

        if (existingSite) {
            throw new Error('Failed to create site, site already exists');
        }

        const newSite = this.repository.create({
            name: site.name
        });

        return this.repository.save(newSite);
    }
    deleteSite = async (id: number): Promise<Site | undefined> => {
        throw new Error("Method not implemented.");
    }

}