-- -- In commentaar want anders runt het script niet in PgAdmin
-- DROP DATABASE IF EXISTS "Bakerij";

-- CREATE DATABASE "Bakerij"
--     WITH
--     OWNER = postgres
--     ENCODING = 'UTF8'
--     LC_COLLATE = 'Dutch_Belgium.1252'
--     LC_CTYPE = 'Dutch_Belgium.1252'
--     LOCALE_PROVIDER = 'libc'
--     TABLESPACE = pg_default
--     CONNECTION LIMIT = -1
--     IS_TEMPLATE = False;
	

CREATE SCHEMA "Bakerij";	

CREATE TABLE IF NOT EXISTS "Bakerij"."people" (
  	"id" SERIAL PRIMARY KEY,
    "firstname" VARCHAR(45) NOT NULL,
    "lastname" VARCHAR(45) NOT NULL
);

CREATE TABLE IF NOT EXISTS "Bakerij"."employees" (
  "people_id" INT PRIMARY KEY NOT NULL,
  "isAdmin" BOOLEAN NOT NULL,
  "password" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT TRUE,
  	"difficulty" BOOLEAN NOT NULL,
  CONSTRAINT "fk_employees_people1"
    FOREIGN KEY ("people_id")
    REFERENCES "Bakerij"."people" ("id")
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "Bakerij"."sites" (
  "id" SERIAL NOT NULL PRIMARY KEY,
  "name" VARCHAR(45) NOT NULL
);

CREATE TABLE IF NOT EXISTS "Bakerij"."orders" (
  "id" SERIAL PRIMARY KEY,
  "price" DECIMAL NOT NULL,
  "payed" BOOLEAN NOT NULL DEFAULT FALSE,
  "completed" BOOLEAN NOT NULL,
  "order_placed_date" TIMESTAMP NOT NULL,
  "order_handeled_date" TIMESTAMP NOT NULL,
  "payment_type" VARCHAR(10) CHECK ("payment_type" IN ('cash', 'payconic')) NOT NULL,
  "people_id" INT NULL,
  "employees_created_order_id" INT NOT NULL,
  "sites_id" INT NULL,
  "employees_handeled_order_id" INT NULL,
  CONSTRAINT "fk_orders_people1"
    FOREIGN KEY ("people_id")
    REFERENCES "Bakerij"."people" ("id")
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT "fk_orders_employees1"
    FOREIGN KEY ("employees_created_order_id")
    REFERENCES "Bakerij"."employees" ("people_id")
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT "fk_orders_sites1"
    FOREIGN KEY ("sites_id")
    REFERENCES "Bakerij"."sites" ("id")
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT "fk_orders_employees2"
    FOREIGN KEY ("employees_handeled_order_id")
    REFERENCES "Bakerij"."employees" ("people_id")
    ON DELETE CASCADE
    ON UPDATE CASCADE
);


CREATE TABLE IF NOT EXISTS "Bakerij"."products" (
  "id" SERIAL PRIMARY KEY,
  "productName" VARCHAR(45) NOT NULL,
  "price" DECIMAL NOT NULL,
  "image" TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS "Bakerij"."orders_has_products" (
  "orders_id" INT NOT NULL,
  "products_id" INT NOT NULL,
  "amount" INT NOT NULL,
  PRIMARY KEY ("orders_id", "products_id"),
  CONSTRAINT "fk_orders_has_products_orders1"
    FOREIGN KEY ("orders_id")
    REFERENCES "Bakerij"."orders" ("id")
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT "fk_orders_has_products_products1"
    FOREIGN KEY ("products_id")
    REFERENCES "Bakerij"."products" ("id")
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "Bakerij"."default_orders" (
  "id" SERIAL PRIMARY KEY,
  "sites_id" INT NOT NULL,
  "day_of_week" VARCHAR(10) CHECK ("day_of_week" IN ('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday')) NOT NULL,
  CONSTRAINT "fk_default_orders_sites1"
    FOREIGN KEY ("sites_id")
    REFERENCES "Bakerij"."sites" ("id")
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "Bakerij"."products_has_default_orders" (
  "products_id" INT NOT NULL,
  "default_orders_id" INT NOT NULL,
  "amount" INT NOT NULL,
  PRIMARY KEY ("products_id", "default_orders_id"),
  CONSTRAINT "fk_products_has_default_orders_products1"
    FOREIGN KEY ("products_id")
    REFERENCES "Bakerij"."products" ("id")
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT "fk_products_has_default_orders_default_orders1"
    FOREIGN KEY ("default_orders_id")
    REFERENCES "Bakerij"."default_orders" ("id")
    ON DELETE CASCADE
    ON UPDATE CASCADE
);


