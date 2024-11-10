import { query } from '../database/db'; 


async function seedPeople() {
    try {
        const peopleData = [
            { firstname: 'John', lastname: 'Doe' },
            { firstname: 'Jane', lastname: 'Smith' },
            { firstname: 'Jim', lastname: 'Beam' },
            { firstname: 'Jack', lastname: 'Daniels' },
            { firstname: 'Alice', lastname: 'Johnson' },
            { firstname: 'Bob', lastname: 'Brown' },
            { firstname: 'Charlie', lastname: 'Chaplin' },
            { firstname: 'David', lastname: 'Goliath' },
            { firstname: 'Emma', lastname: 'Stone' },
            { firstname: 'Frank', lastname: 'Castle' }
        ];

        const insertQuery = `INSERT INTO "Bakerij"."people" (first_name, last_name) VALUES ($1, $2)`;
        for (const person of peopleData) {
            await query(insertQuery, [person.firstname, person.lastname]);
        }
        console.log('People seeded successfully.');
    } catch (error) {
        console.error('Error seeding people:', error);
        throw error;
    }
}

async function seedProducts() {
    try {
        const productsData = [
            { name: 'Bread', price: 2.5, image: 'bread.png', day: 'monday' },
            { name: 'Croissant', price: 1.2, image: 'croissant.png', day: 'monday' },
            { name: 'Baguette', price: 1.8, image: 'baguette.png', day: 'monday' },
            { name: 'Muffin', price: 2.0, image: 'muffin.png', day: 'monday' },
            { name: 'Cake', price: 10.0, image: 'cake.png', day: 'monday' }
        ];

        const insertQuery = `INSERT INTO "Bakerij"."products" (product_name, price, image, day_of_week) VALUES ($1, $2, $3, $4)`;
        for (const product of productsData) {
            await query(insertQuery, [product.name, product.price, product.image, product.day]);
        }
        console.log('Products seeded successfully.');
    } catch (error) {
        console.error('Error seeding products:', error);
        throw error;
    }
}

async function seedEmployees() {
    try {
        const insertQuery = `INSERT INTO "Bakerij"."employees" (people_id, is_admin, password, image, active, difficulty) VALUES ($1, $2, $3, $4, $5, $6)`;
        const data = [
            [1, true, 'password123', 'employee1.png', true, false],
            [2, false, 'password456', 'employee2.png', true, true],
            [3, false, 'password789', 'employee3.png', true, false]
        ];

        for (const entry of data) {
            await query(insertQuery, entry);
        }
        console.log('Employees seeded successfully.');
    } catch (error) {
        console.error('Error seeding employees:', error);
        throw error;
    }
}

async function seedSites() {
    try {
        const insertQuery = `INSERT INTO "Bakerij"."sites" (name) VALUES ($1)`;
        const data = [
            ['Main Bakery'],
            ['Downtown Branch'],
            ['Uptown Branch']
        ];

        for (const entry of data) {
            await query(insertQuery, entry);
        }
        console.log('Sites seeded successfully.');
    } catch (error) {
        console.error('Error seeding sites:', error);
        throw error;
    }
}

async function seedOrders() {
    try {
        const insertQuery = `
            INSERT INTO "Bakerij"."orders" (price, payed, completed, order_date, order_placed_date, order_handeled_date, payment_type, people_id, employees_created_order_id, sites_id, employees_handeled_order_id) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`;
        const ordersData = [
            [15.00, true, false, new Date(), new Date(), null, 'cash', 1, 2, null, null],
            [20.00, false, false, new Date(), new Date(), null, null, 2, 1, null, null],
            [30.00, true, true, new Date(), new Date(), new Date(), 'payconic', null, 2, 1, 2],
            [0, true, true, new Date(), new Date(), new Date(), 'payconic', null, 1, 1, 1]
        ];

        for (const order of ordersData) {
            await query(insertQuery, order);
        }
        console.log('Orders seeded successfully.');
    } catch (error) {
        console.error('Error seeding orders:', error);
        throw error;
    }
}

async function seedDefaultOrders() {
    try {
        const insertQuery = `INSERT INTO "Bakerij"."default_orders" (sites_id, day_of_week) VALUES ($1, $2)`;
        const data = [
            [1, 'monday'],
            [2, 'tuesday'],
            [3, 'wednesday']
        ];

        for (const entry of data) {
            await query(insertQuery, entry);
        }
        console.log('Default orders seeded successfully.');
    } catch (error) {
        console.error('Error seeding default orders:', error);
        throw error;
    }
}

async function seedDefaultOrdersHasProducts() {
    try {
        const insertQuery = `INSERT INTO "Bakerij"."default_orders_has_products" (default_orders_id, products_id, amount) VALUES ($1, $2, $3)`;
        const data = [
            [1, 1, 10],
            [1, 2, 15],
            [2, 3, 8],
            [3, 4, 20]
        ];

        for (const entry of data) {
            await query(insertQuery, entry);
        }
        console.log('Default orders has products seeded successfully.');
    } catch (error) {
        console.error('Error seeding default orders has products:', error);
        throw error;
    }
}

async function seedOrderHasProducts() {
    try {
        const insertQuery = `INSERT INTO "Bakerij"."orders_has_products" (orders_id, products_id, amount) VALUES ($1, $2, $3)`;
        const data = [
            [1, 1, 3],
            [1, 2, 2],
            [2, 3, 5],
            [3, 4, 1]
        ];

        for (const entry of data) {
            await query(insertQuery, entry);
        }
        console.log('Orders has products seeded successfully.');
    } catch (error) {
        console.error('Error seeding orders has products:', error);
        throw error;
    }
}

// Main seeding functie om alle tabellen te seeden
async function runSeeders() {
    try {
        console.log('Starting seeding process...');
        await seedPeople();
        await seedProducts();
        await seedEmployees();
        await seedSites();
        await seedOrders();
        await seedDefaultOrders();
        await seedOrderHasProducts();
        await seedDefaultOrdersHasProducts();
        console.log('All seeders have been executed successfully.');
    } catch (error) {
        console.error('Error executing seeders:', error);
    }
}


runSeeders();
