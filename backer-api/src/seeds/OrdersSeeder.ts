import { QueryRunner } from 'typeorm';

export class OrdersSeeder {
    public async run(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "Bakkerij"."orders" (price, payed, completed, order_placed_date, order_handeled_date, payment_type, people_id, employees_created_order_id, sites_id, employees_handeled_order_id) VALUES
            (15.00, true, false, NOW(), NOW(), 'cash', 1, 2, NULL, 2),
            (20.00, false, false, NOW(), NULL, 'NULL', 2, 1, NULL, NULL),
            (30.00, true, true, NOW(), NOW(), 'cash', 3, 2, 1, 2);`
        );
    }
}
