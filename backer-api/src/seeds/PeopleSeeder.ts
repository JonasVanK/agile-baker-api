import { QueryRunner } from 'typeorm';

export class PeopleSeeder {
    public async run(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `INSERT INTO "Bakkerij"."people" (first_name, last_name) VALUES
            ('John', 'Doe'),
            ('Jane', 'Smith'),
            ('Jim', 'Beam'),
            ('Jack', 'Daniels'),
            ('Alice', 'Johnson'),
            ('Bob', 'Brown'),
            ('Charlie', 'Chaplin'),
            ('David', 'Goliath'),
            ('Emma', 'Stone'),
            ('Frank', 'Castle');`
        );
    }
}
