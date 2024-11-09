import { QueryRunner } from 'typeorm';

export class EmployeesSeeder {
    public async run(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "Bakerij"."employees" (people_id, is_admin, password, image, active, difficulty) VALUES
            (1, true, 'password123', 'employee1.png', true, false),
            (2, false, 'password456', 'employee2.png', true, true),
            (3, false, 'password789', 'employee3.png', true, false);`
        );
    }
}
