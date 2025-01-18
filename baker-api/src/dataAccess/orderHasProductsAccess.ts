import { Repository } from "typeorm";
import { order_has_products } from "../entities/orderHasProductsEntity";
import { OrderHasProductInput } from "../types";
import { OrderHasProductsAccessInterface } from "./interfaces";

export class OrderHasProductsAccessImplementation implements OrderHasProductsAccessInterface {
    private orderHasProductsRepository: Repository<order_has_products>;
    constructor(
        orderHasProductsRepository: Repository<order_has_products>
    ) {
      this.orderHasProductsRepository = orderHasProductsRepository;
    }
    createOrderHasProduct = async(orderHasProduct:OrderHasProductInput): Promise<void> => {
        const orderHasProductResult = this.orderHasProductsRepository.create({
            orders_id: orderHasProduct.orderId,
            products_id: orderHasProduct.productId,
            amount: orderHasProduct.amount,
          });

          await this.orderHasProductsRepository.save(orderHasProductResult);
    }

    deleteByOrderId = async (orderId: number): Promise<void> => {
      await this.orderHasProductsRepository.delete({ orders_id: orderId });

    }
    
    deleteByProductId = async (productId: number): Promise<void> => {
      await this.orderHasProductsRepository.delete({ products_id: productId });
  };
}