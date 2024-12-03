import { Product } from "../types";
import { ProductAccessInterface } from "./interfaces"
export class ProductAccessImplementation implements ProductAccessInterface {
    productById(id: number): Promise<Product | undefined> {
        throw new Error("Method not implemented.");
        console.log(id)
    }

}