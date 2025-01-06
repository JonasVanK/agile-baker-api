import { Repository } from "typeorm";
import { DefaultOrderHasProductsAccessInterface } from "./interfaces";
import { default_order_has_products } from "../entities/defaultOrderHasProductsEntity";
import { DefaultOrderHasProductInput } from "../types";
export class DefaultOrderHasProductsAccessImplementation
  implements DefaultOrderHasProductsAccessInterface
{
  private repository: Repository<default_order_has_products>;
  constructor(repository: Repository<default_order_has_products>) {
    this.repository = repository;
  }

  deleteDefaultOrderHasProduct = async (
    default_orders_id: number
  ): Promise<void> => {
    await this.repository.delete({ default_orders_id });
  };
  createOrderHasProduct = async (
    defaultOrderHasProduct: DefaultOrderHasProductInput
  ): Promise<void> => {
    const defaultOrderHasProductResult = this.repository.create({
      default_orders_id: defaultOrderHasProduct.defaultOrderId,
      products_id: defaultOrderHasProduct.productId,
      amount: defaultOrderHasProduct.amount,
    });

    await this.repository.save(defaultOrderHasProductResult);
  };
}
