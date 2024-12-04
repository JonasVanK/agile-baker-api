import { Repository } from 'typeorm';
import { DefaultOrderHasProductsAccessInterface } from './interfaces'
import { default_order_has_products } from '../entities/defaultOrderHasProductsEntity'
export class DefaultOrderHasProductsAccessImplementation implements DefaultOrderHasProductsAccessInterface {
    private repository: Repository<default_order_has_products>
    constructor(repository: Repository<default_order_has_products>) {
        this.repository = repository
    }

    deleteDefaultOrderHasProduct = async (default_orders_id: number): Promise<void> => {
        await this.repository.delete({ default_orders_id })
    }
}