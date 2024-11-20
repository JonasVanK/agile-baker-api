import AppDataSource from '../ormconfig';
import { people } from '../entities/peopleEntity';
import { employees } from '../entities/employeeEntity';
import { products } from '../entities/productEntity';
import { sites } from '../entities/siteEntity';
import { orders } from '../entities/orderEntity';
import { default_orders } from '../entities/defaultOrderEntity';
import { order_has_product } from '../entities/orderHasProductEntity';
import { default_order_has_product } from '../entities/defaultOrderHasProductEntity';
import { hashPassword} from '../utils/hashPassword'
import { Not, IsNull } from 'typeorm';

async function seedPeople() {
    const peopleRepository = AppDataSource.getRepository(people);
    const peopleData = [
        { first_name: 'John', last_name: 'Doe' },
        { first_name: 'Jane', last_name: 'Smith' },
        { first_name: 'Jim', last_name: 'Beam' },
        { first_name: 'Jack', last_name: 'Daniels' },
        { first_name: 'Alice', last_name: 'Johnson' },
        { first_name: 'Bob', last_name: 'Brown' },
        { first_name: 'Charlie', last_name: 'Chaplin' },
        { first_name: 'David', last_name: 'Goliath' },
        { first_name: 'Emma', last_name: 'Stone' },
        { first_name: 'Frank', last_name: 'Castle' }
    ];
    const peopleEntities = peopleData.map(data => peopleRepository.create(data));
    await peopleRepository.save(peopleEntities);
    console.log('People seeded successfully.');
}

async function seedProducts() {
    const productRepository = AppDataSource.getRepository(products);
    const productsData = [
        { product_name: 'Bread', price: 2.5, image: 'bread.png', day_of_week: 'monday' as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' },
        { product_name: 'Croissant', price: 1.2, image: 'croissant.png', day_of_week: 'monday' as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' },
        { product_name: 'Baguette', price: 1.8, image: 'baguette.png', day_of_week: 'monday' as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' },
        { product_name: 'Muffin', price: 2.0, image: 'muffin.png', day_of_week: 'monday' as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'},
        { product_name: 'Cake', price: 10.0, image: 'cake.png', day_of_week: 'monday' as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'}
    ];
    const productsEntities = productsData.map(data => productRepository.create(data));
    await productRepository.save(productsEntities);
    console.log('Products seeded successfully.');
}

async function seedEmployees() {
    const employeeRepository = AppDataSource.getRepository(employees);
    const peopleRepository = AppDataSource.getRepository(people);

    // Fetch the corresponding People objects
    const john = await peopleRepository.findOneBy({ first_name: "John"});
    const jane = await peopleRepository.findOneBy({ first_name: "Jane" });
    const jim = await peopleRepository.findOneBy({ first_name: "Jim" });

    if (!john || !jane || !jim) throw new Error("Required People not found.");

    const employeesData = [
        { person: john, is_admin: true, password:  hashPassword('password123', john.id + "_" + john.first_name), image: 'employee1.png', active: true, difficulty: false },
        { person: jane, is_admin: false, password: hashPassword('password456', jane.id + "_" + jane.first_name), image: 'employee2.png', active: true, difficulty: true },
        { person: jim, is_admin: false, password: hashPassword('password789', jim.id + "_" + jim.first_name), image: 'employee3.png', active: true, difficulty: false }
    ];
    const employeeEntities = employeesData.map(data => employeeRepository.create(data));
    await employeeRepository.save(employeeEntities);
    console.log('Employees seeded successfully.');
}

async function seedSites() {
    const siteRepository = AppDataSource.getRepository(sites);
    const sitesData = [
        { name: 'Main Bakery' },
        { name: 'Downtown Branch' },
        { name: 'Uptown Branch' }
    ];
    const siteEntities = sitesData.map(data => siteRepository.create(data));
    await siteRepository.save(siteEntities);
    console.log('Sites seeded successfully.');
}

function getDateOnly(date: Date): Date {
    return new Date(date.toISOString().split('T')[0]);
}

async function seedOrders() {
    const orderRepository = AppDataSource.getRepository(orders);
    const peopleRepository = AppDataSource.getRepository(people);
    const employeeRepository = AppDataSource.getRepository(employees);
    const siteRepository = AppDataSource.getRepository(sites);

    const john = await peopleRepository.findOneBy({ first_name: "John"});
    const jane = await peopleRepository.findOneBy({ first_name: "Jane" });
    const employee1 = await employeeRepository.findOneBy({ people_id: john?.id });
    const employee2 = await employeeRepository.findOneBy({ people_id: jane?.id });
    const site1 = await siteRepository.findOneBy({ name: 'Main Bakery' });

    if (!john || !jane || !employee1 || !employee2 || !site1) throw new Error("Required objects not found.");

    const ordersData = [
        { price: 15.00, payed: true, completed: false, order_placed_date: getDateOnly(new Date()), order_date: getDateOnly(new Date()), payment_type: 'cash' as 'cash' | 'payconic', person: john.id, created_by_employee: employee2.people_id },
        { price: 20.00, payed: false, completed: false, order_placed_date: getDateOnly(new Date()), order_date: getDateOnly(new Date()), person: jane.id, created_by_employee: employee1.people_id },
        { price: 30.00, payed: true, completed: true, order_placed_date: getDateOnly(new Date()), order_date: getDateOnly(new Date()), order_handeled_date: getDateOnly(new Date()), payment_type: 'payconic' as 'cash' | 'payconic', person: john.id, created_by_employee: employee2.people_id, site: site1.id },
        { price: 0, payed: true, completed: true, order_placed_date: getDateOnly(new Date()), order_date: getDateOnly(new Date()), order_handeled_date: getDateOnly(new Date()), payment_type: 'payconic' as 'cash' | 'payconic', person: jane.id, created_by_employee: employee1.people_id, site: site1.id }
    ];

    const orderEntities = ordersData.map(data => orderRepository.create(data));
    await orderRepository.save(orderEntities);
    console.log('Orders seeded successfully.');
}

async function seedDefaultOrders() {
    const defaultOrderRepository = AppDataSource.getRepository(default_orders);
    const siteRepository = AppDataSource.getRepository(sites);

    // Fetch the corresponding sites
    const mainBakery = await siteRepository.findOneBy({ name: "Main Bakery" });
    const downtownBranch = await siteRepository.findOneBy({ name: "Downtown Branch" });
    const uptownBranch = await siteRepository.findOneBy({ name: "Uptown Branch" });

    if (!mainBakery || !downtownBranch || !uptownBranch) {
        throw new Error("Required sites not found.");
    }

    const defaultOrdersData = [
        { site: mainBakery, day_of_week: "monday" as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' },
        { site: downtownBranch, day_of_week: "tuesday" as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'},
        { site: uptownBranch, day_of_week: "wednesday" as 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'},
    ];

    const defaultOrderEntities = defaultOrdersData.map(data => defaultOrderRepository.create(data));
    await defaultOrderRepository.save(defaultOrderEntities);

    console.log("Default orders seeded successfully.");
}

async function seedDefaultOrdersHasProducts() {
    const defaultOrderHasProductRepository = AppDataSource.getRepository(default_order_has_product);
    const defaultOrderRepository = AppDataSource.getRepository(default_orders);
    const productRepository = AppDataSource.getRepository(products);
    const siteRepository = AppDataSource.getRepository(sites);

    const site1 = await siteRepository.findOneBy({name: "Main Bakery"})
    const site2 = await siteRepository.findOneBy({name: "Downtown Branch"})
    const site3 = await siteRepository.findOneBy({name: "Uptown Branch" })
    // Fetch required default orders and products
    const defaultOrder1 = await defaultOrderRepository.findOneBy({ id: site1?.id });
    const defaultOrder2 = await defaultOrderRepository.findOneBy({ id: site2?.id });
    const defaultOrder3 = await defaultOrderRepository.findOneBy({ id: site3?.id });

    const product1 = await productRepository.findOneBy({ product_name: "Bread" });
    const product2 = await productRepository.findOneBy({ product_name: "Croissant" });
    const product3 = await productRepository.findOneBy({ product_name: "Baguette" });
    const product4 = await productRepository.findOneBy({ product_name: "Muffin" });

    if (!defaultOrder1 || !defaultOrder2 || !defaultOrder3 || !product1 || !product2 || !product3 || !product4) {
        throw new Error("Required default orders or products not found.");
    }

    const defaultOrdersHasProductsData = [
        { default_orders_id: defaultOrder1.id, products_id: product1.id, amount: 10 },
        { default_orders_id: defaultOrder1.id, products_id: product2.id, amount: 15 },
        { default_orders_id: defaultOrder2.id, products_id: product3.id, amount: 8 },
        { default_orders_id: defaultOrder3.id, products_id: product4.id, amount: 20 },
    ];

    const defaultOrderHasProductEntities = defaultOrdersHasProductsData.map(data =>
        defaultOrderHasProductRepository.create(data)
    );
    await defaultOrderHasProductRepository.save(defaultOrderHasProductEntities);

    console.log("Default orders has products seeded successfully.");
}

async function seedOrderHasProducts() {
    const orderHasProductRepository = AppDataSource.getRepository(order_has_product);
    const orderRepository = AppDataSource.getRepository(orders);
    const productRepository = AppDataSource.getRepository(products);

    const order = await orderRepository.find({
        where: {
            price: Not(IsNull()), // Fetch orders where price is not null
        },
        take: 3, // Limit the result to 3 orders
    });
    
    if (orders.length < 3) {
        throw new Error("Not enough orders found with a non-null price.");
    }
    
    const [order1, order2, order3] = order; // Extract the three orders
    

    const product1 = await productRepository.findOneBy({ product_name: "Bread" });
    const product2 = await productRepository.findOneBy({ product_name: "Croissant" });
    const product3 = await productRepository.findOneBy({ product_name: "Baguette" });
    const product4 = await productRepository.findOneBy({ product_name: "Muffin" });

    if (!order1 || !order2 || !order3 || !product1 || !product2 || !product3 || !product4) {
        throw new Error("Required orders or products not found.");
    }

    const orderHasProductsData = [
        { order: order1, product: product1, amount: 3 },
        { order: order1, product: product2, amount: 2 },
        { order: order2, product: product3, amount: 5 },
        { order: order3, product: product4, amount: 1 },
    ];

    const orderHasProductEntities = orderHasProductsData.map(data =>
        orderHasProductRepository.create(data)
    );
    await orderHasProductRepository.save(orderHasProductEntities);

    console.log("Orders has products seeded successfully.");
}


// Main seeding functie
async function runSeeders() {
    try {
        console.log('Starting seeding process...');
        await AppDataSource.initialize();
        console.log("Database connected.");
        await seedPeople();
        await seedProducts();
        await seedEmployees();
        await seedSites();
        await seedOrders();
        await seedDefaultOrders();
        await seedDefaultOrdersHasProducts();
        await seedOrderHasProducts();
        console.log('All seeders have been executed successfully.');
    } catch (error) {
        console.error('Error executing seeders:', error);
    }
}

runSeeders();



