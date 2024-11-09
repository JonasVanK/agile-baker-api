import { QueryRunner } from 'typeorm';

export class ProductsSeeder {
    public async run(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "Bakkerij"."products" (product_name, price, image) VALUES
            ('Bread', 2.50, 'bread.png'),
            ('Croissant', 1.20, 'croissant.png'),
            ('Baguette', 1.80, 'baguette.png'),
            ('Muffin', 2.00, 'muffin.png'),
            ('Cake', 10.00, 'cake.png');`
        );
    }
}
