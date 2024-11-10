import { Seeder, Factory } from 'typeorm-seeding';
import { Connection } from 'typeorm';
import { OrderHasProducts } from '../order-has-products/order-has-products.entity';
import { Orders } from '../orders/orders.entity';
import { Products } from '../products/products.entity';

export default class CreateOrderHasProducts implements Seeder {
  public async run(factory: Factory, connection: Connection): Promise<void> {
    const orders = await connection.getRepository(Orders).find();
    const products = await connection.getRepository(Products).find();

    if (orders.length === 0 || products.length === 0) {
      console.error('Er zijn geen bestaande orders of producten om de seeder uit te voeren.');
      return;
    }

    const orderHasProductsData = orders.flatMap(order => 
      products.map(product => ({
        orders_id: order.id,
        products_id: product.id,
        amount: Math.floor(Math.random() * 10) + 1, // Willekeurig aantal
      }))
    );

    await connection
      .createQueryBuilder()
      .insert()
      .into(OrderHasProducts)
      .values(orderHasProductsData)
      .execute();
  }
}
