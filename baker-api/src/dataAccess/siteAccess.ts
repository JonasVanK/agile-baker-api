import { Site } from "../types";
import { SiteAccessInterface } from "./interfaces"
export class SiteAccessImplementation implements SiteAccessInterface {
    siteById(id: number): Promise<Site | undefined> {
        throw new Error("Method not implemented.");
        console.log(id)
    }

}