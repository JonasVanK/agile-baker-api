import { Repository } from 'typeorm';
import { DefaultOrderHasProductsAccessInterface } from './interfaces'
import { default_order_has_products } from '../entities/defaultOrderHasProductsEntity'
import { DefaultOrderHasProductInput } from "../types";
import { defaultOrderAccess, productAccess } from "../services/dependencyInjectionService"
export class DefaultOrderHasProductsAccessImplementation implements DefaultOrderHasProductsAccessInterface {
    private repository: Repository<default_order_has_products>
    constructor(repository: Repository<default_order_has_products>) {
        this.repository = repository
    }

    deleteDefaultOrderHasProduct = async (default_orders_id: number): Promise<void> => {
        await this.repository.delete({ default_orders_id })
    }

    createOrderHasProduct = async (
      defaultOrderHasProduct: DefaultOrderHasProductInput
    ): Promise<void> => {
      const product = await productAccess.productById(defaultOrderHasProduct.productId)
      const defaultOrder = await defaultOrderAccess.defaultOrderById(defaultOrderHasProduct.defaultOrderId)
      if (!product) {
          throw new Error(`Failed to create default order has product, product with id ${defaultOrderHasProduct.productId} does not exist`)
      }
      if (!defaultOrder) {
          throw new Error(`Failed to create default order has product, default order with id ${defaultOrderHasProduct.defaultOrderId} does not exist`)
      }
      const defaultOrderHasProductResult = this.repository.create({
        default_orders_id: defaultOrderHasProduct.defaultOrderId,
        products_id: defaultOrderHasProduct.productId,
        amount: defaultOrderHasProduct.amount,
      });
  
      await this.repository.save(defaultOrderHasProductResult);
    };

    deleteByProductId = async (productId: number): Promise<void> => {
        await this.repository.delete({ products_id: productId });
    };
}