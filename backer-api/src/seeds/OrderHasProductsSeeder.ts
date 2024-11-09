import { QueryRunner } from 'typeorm';

export class OrderHasProductsSeeder {
    public async run(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "Bakkerij"."orders_has_products" (orders_id, products_id, amount) VALUES
            (1, 1, 3),
            (1, 2, 2),
            (2, 3, 5),
            (3, 4, 1);`
        );
    }
}
