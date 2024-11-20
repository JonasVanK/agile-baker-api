import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1732098338478 implements MigrationInterface {
    name = 'InitialMigration1732098338478'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Drop existing schema (if any)
        await queryRunner.query(`DROP SCHEMA IF EXISTS "Bakerij" CASCADE`);

        // Create new schema
        await queryRunner.query(`CREATE SCHEMA IF NOT EXISTS "Bakerij"`);
        
        //create tables
        await queryRunner.query(`CREATE TABLE "Bakerij"."people" ("id" SERIAL NOT NULL, "first_name" character varying NOT NULL, "last_name" character varying NOT NULL, CONSTRAINT "PK_aa866e71353ee94c6cc51059c5b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "Bakerij"."employees" ("people_id" integer NOT NULL, "is_admin" boolean NOT NULL, "password" character varying NOT NULL, "image" character varying NOT NULL, "active" boolean NOT NULL, "difficulty" boolean NOT NULL, CONSTRAINT "PK_f7365b9fb1856b3a9dcd697df50" PRIMARY KEY ("people_id"))`);
        await queryRunner.query(`CREATE TABLE "Bakerij"."orders" ("id" SERIAL NOT NULL, "price" integer NOT NULL, "payed" boolean NOT NULL, "completed" boolean NOT NULL, "order_placed_date" TIMESTAMP NOT NULL, "order_date" TIMESTAMP NOT NULL, "order_handeled_date" TIMESTAMP, "payment_type" character varying, "people_id" integer, "employees_created_order_id" integer, "employees_handeled_order_id" integer, "sites_id" integer, CONSTRAINT "PK_710e2d4957aa5878dfe94e4ac2f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "Bakerij"."default_orders" ("id" SERIAL NOT NULL, "day_of_week" character varying NOT NULL, "sites_id" integer, CONSTRAINT "PK_f99bc08fec05acd137c4380a3ff" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "Bakerij"."sites" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_4f5eccb1dfde10c9170502595a7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "Bakerij"."products" ("id" SERIAL NOT NULL, "product_name" character varying NOT NULL, "price" numeric NOT NULL, "image" character varying NOT NULL, "day_of_week" character varying NOT NULL, CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "Bakerij"."orders_has_products" ("orders_id" integer NOT NULL, "products_id" integer NOT NULL, "amount" integer NOT NULL, CONSTRAINT "PK_531b08c28ec52d8802352ccf3e4" PRIMARY KEY ("orders_id", "products_id"))`);
        await queryRunner.query(`CREATE TABLE "Bakerij"."default_orders_has_products" ("default_orders_id" integer NOT NULL, "products_id" integer NOT NULL, "amount" integer NOT NULL, CONSTRAINT "PK_7a58b6c115ca831547cf1f02437" PRIMARY KEY ("default_orders_id", "products_id"))`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."employees" ADD CONSTRAINT "FK_f7365b9fb1856b3a9dcd697df50" FOREIGN KEY ("people_id") REFERENCES "Bakerij"."people"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders" ADD CONSTRAINT "FK_a31c1b61ddde1a629954cf1cb51" FOREIGN KEY ("people_id") REFERENCES "Bakerij"."people"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders" ADD CONSTRAINT "FK_5b514d0bba7ab87cbb368009c29" FOREIGN KEY ("employees_created_order_id") REFERENCES "Bakerij"."employees"("people_id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders" ADD CONSTRAINT "FK_c507575f0637364a9a7f83ebb1f" FOREIGN KEY ("employees_handeled_order_id") REFERENCES "Bakerij"."employees"("people_id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders" ADD CONSTRAINT "FK_1adff854e5f0389c57d018ffe9b" FOREIGN KEY ("sites_id") REFERENCES "Bakerij"."sites"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."default_orders" ADD CONSTRAINT "FK_5aa9c60c1137e620a9759a4a290" FOREIGN KEY ("sites_id") REFERENCES "Bakerij"."sites"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders_has_products" ADD CONSTRAINT "FK_b91b203bdc8073b72b1be162c8d" FOREIGN KEY ("orders_id") REFERENCES "Bakerij"."orders"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders_has_products" ADD CONSTRAINT "FK_725c5455e123cb886e6e5f1ecaa" FOREIGN KEY ("products_id") REFERENCES "Bakerij"."products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."default_orders_has_products" ADD CONSTRAINT "FK_0f6e4c780f44435209b66099527" FOREIGN KEY ("products_id") REFERENCES "Bakerij"."products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."default_orders_has_products" ADD CONSTRAINT "FK_ef856b8cc19e4d7dfb997a0a2ad" FOREIGN KEY ("default_orders_id") REFERENCES "Bakerij"."default_orders"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Bakerij"."default_orders_has_products" DROP CONSTRAINT "FK_ef856b8cc19e4d7dfb997a0a2ad"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."default_orders_has_products" DROP CONSTRAINT "FK_0f6e4c780f44435209b66099527"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders_has_products" DROP CONSTRAINT "FK_725c5455e123cb886e6e5f1ecaa"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders_has_products" DROP CONSTRAINT "FK_b91b203bdc8073b72b1be162c8d"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."default_orders" DROP CONSTRAINT "FK_5aa9c60c1137e620a9759a4a290"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders" DROP CONSTRAINT "FK_1adff854e5f0389c57d018ffe9b"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders" DROP CONSTRAINT "FK_c507575f0637364a9a7f83ebb1f"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders" DROP CONSTRAINT "FK_5b514d0bba7ab87cbb368009c29"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."orders" DROP CONSTRAINT "FK_a31c1b61ddde1a629954cf1cb51"`);
        await queryRunner.query(`ALTER TABLE "Bakerij"."employees" DROP CONSTRAINT "FK_f7365b9fb1856b3a9dcd697df50"`);
        await queryRunner.query(`DROP TABLE "Bakerij"."default_orders_has_products"`);
        await queryRunner.query(`DROP TABLE "Bakerij"."orders_has_products"`);
        await queryRunner.query(`DROP TABLE "Bakerij"."products"`);
        await queryRunner.query(`DROP TABLE "Bakerij"."sites"`);
        await queryRunner.query(`DROP TABLE "Bakerij"."default_orders"`);
        await queryRunner.query(`DROP TABLE "Bakerij"."orders"`);
        await queryRunner.query(`DROP TABLE "Bakerij"."employees"`);
        await queryRunner.query(`DROP TABLE "Bakerij"."people"`);
        await queryRunner.query(`DROP SCHEMA IF EXISTS "Bakerij" CASCADE`);
    }

}
