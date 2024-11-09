import { QueryRunner } from 'typeorm';

export class DefaultOrdersSeeder {
    public async run(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "Bakerij"."default_orders" (sites_id, day_of_week) VALUES
            (1, 'Monday'),
            (2, 'Tuesday'),
            (3, 'Wednesday');`
        );
    }
}
