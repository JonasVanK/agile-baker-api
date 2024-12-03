import { Order } from "../types";
import { OrderAccessInterface } from "./interfaces"
export class OrderAccessImplementation implements OrderAccessInterface {
    orderById(id: number): Promise<Order | undefined> {
        throw new Error("Method not implemented.");
        console.log(id)
    }
    

}