import { QueryRunner } from 'typeorm';

export class SitesSeeder {
    public async run(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "Bakkerij"."sites" (name) VALUES
            ('Main Bakery'),
            ('Downtown Branch'),
            ('Uptown Branch');`
        );
    }
}
