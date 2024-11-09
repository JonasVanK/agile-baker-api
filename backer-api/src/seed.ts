import { QueryRunner, DataSource } from 'typeorm';
import { DefaultOrdersHasProductsSeeder } from './seeds/DefaultOrdersHasProductsSeeder';
import { DefaultOrdersSeeder } from './seeds/DefaultOrdersSeeder';
import { EmployeesSeeder } from './seeds/EmployeesSeeder';
import { OrderHasProductsSeeder } from './seeds/OrderHasProductsSeeder';
import { OrdersSeeder } from './seeds/OrdersSeeder';
import { PeopleSeeder } from './seeds/PeopleSeeder';
import { ProductsSeeder } from './seeds/ProductsSeeder';
import { SitesSeeder } from './seeds/SitesSeeder';

export class SeederRunner {
    private queryRunner: QueryRunner;

    constructor(private dataSource: DataSource) {
        this.queryRunner = dataSource.createQueryRunner();
    }

    // Run all seeders
    public async run(): Promise<void> {
        await this.queryRunner.startTransaction();
        try {
            await this.runSeeders();
            await this.queryRunner.commitTransaction();
            console.log('Seeders uitgevoerd!');
        } catch (error) {
            await this.queryRunner.rollbackTransaction();
            console.error('Fout bij het uitvoeren van de seeders:', error);
        } finally {
            await this.queryRunner.release();
        }
    }

    // Method to run all seeders
    private async runSeeders(): Promise<void> {
        const seeders = [
            new DefaultOrdersHasProductsSeeder(),
            new DefaultOrdersSeeder(),
            new EmployeesSeeder(),
            new OrderHasProductsSeeder(),
            new OrdersSeeder(),
            new PeopleSeeder(),
            new ProductsSeeder(),
            new SitesSeeder(),
        ];

        for (const seeder of seeders) {
            await seeder.run(this.queryRunner);
        }
    }
}
