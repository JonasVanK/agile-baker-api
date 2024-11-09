import { QueryRunner } from 'typeorm';

export class DefaultOrdersHasProductsSeeder {
    public async run(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "Bakerij"."default_orders_has_products" (default_orders_id, products_id, amount) VALUES
            (1, 1, 10),
            (1, 2, 15),
            (2, 3, 8),
            (3, 4, 20);`
        );
    }
}
