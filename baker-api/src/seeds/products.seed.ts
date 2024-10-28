import { Seeder, Factory } from 'typeorm-seeding';
import { Connection } from 'typeorm';
import { Products } from '../products/products.entity';

export default class CreateProducts implements Seeder {
  public async run(factory: Factory, connection: Connection): Promise<void> {
    const productsData = [
      { productName: 'Bread', price: 1.50, image: 'https://example.com/bread.png' },
      { productName: 'Cake', price: 3.00, image: 'https://example.com/cake.png' },
      { productName: 'Cookies', price: 2.50, image: 'https://example.com/cookies.png' }
    ];

    await connection
      .createQueryBuilder()
      .insert()
      .into(Products)
      .values(productsData)
      .execute();
  }
}
