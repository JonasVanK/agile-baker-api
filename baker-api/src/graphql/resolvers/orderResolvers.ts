import { query } from '../../database/db';
import { employees } from '../../entities/employeesEntity';
import { orders } from '../../entities/ordersEntity';
import { order_has_products } from '../../entities/orderHasProductsEntity';
import { products } from '../../entities/productsEntity';
import AppDataSource from '../../ormconfig';
import { OrderInput } from '../../types';

export const orderResolvers = {
  Query: {
    getOrders: async () => {
      try {
        const result = await query(`
          SELECT 
          o.id AS order_id,
          o.price,
          o.paid,
          o.completed,
          o.order_placed_date,
          o.order_date,
          o.order_handled_date,
          o.payment_type,

          -- People data
          p.id AS person_id,
          p.first_name,
          p.last_name,

          -- Employees who created the order
          ec.people_id AS created_employee_id,
          ec.is_admin AS created_employee_is_admin,
          ec.image AS created_employee_image,
          ec.active AS created_employee_active,
          ec.difficulty AS created_employee_difficulty,

          -- Employees who handled the order
          eh.people_id AS handled_employee_id,
          eh.is_admin AS handled_employee_is_admin,
          eh.image AS handled_employee_image,
          eh.active AS handled_employee_active,
          eh.difficulty AS handled_employee_difficulty,

          -- Site data
          s.id AS site_id,
          s.name AS site_name,

          -- Product data with amount from orders_has_products
          po.id AS product_id,
          po.product_name,
          po.price AS product_price,
          po.image AS product_image,
          po.day_of_week,
          COALESCE(orders_has_products.amount, 0) AS amount      

          FROM "Baker"."orders" o
          LEFT JOIN "Baker"."people" p ON o.people_id = p.id
          LEFT JOIN "Baker"."employees" ec ON o.employees_created_order_id = ec.people_id
          LEFT JOIN "Baker"."employees" eh ON o.employees_handled_order_id = eh.people_id
          LEFT JOIN "Baker"."sites" s ON o.sites_id = s.id
          LEFT JOIN "Baker"."orders_has_products" orders_has_products ON orders_has_products.orders_id = o.id
          LEFT JOIN "Baker"."products" po ON orders_has_products.products_id = po.id
          ORDER BY o.id;
        `);

        if (result.rows.length === 0) {
          throw new Error('NO_ORDERS');
        }

        const ordersMap = new Map();
        for (const row of result.rows) {
          if (!ordersMap.has(row.order_id)) {
            ordersMap.set(row.order_id, {
              id: row.order_id,
              price: row.price,
              paid: row.paid,
              completed: row.completed,
              order_placed_date: new Date(row.order_placed_date).toISOString(),
              order_date: new Date(row.order_date).toISOString(),
              order_handled_date: row.order_handled_date ? new Date(row.order_handled_date).toISOString() : null,
              payment_type: row.payment_type,
              people: row.person_id ? {
                id: row.person_id,
                first_name: row.first_name,
                last_name: row.last_name
              } : null,
              site: row.site_id ? {
                id: row.site_id,
                name: row.site_name
              } : null,
              employees_created_order: {
                people_id: row.created_employee_id,
                is_admin: row.created_employee_is_admin,
                image: row.created_employee_image,
                active: row.created_employee_active,
                difficulty: row.created_employee_difficulty
              },
              employees_handled_order: row.handled_employee_id ? {
                people_id: row.handled_employee_id,
                is_admin: row.handled_employee_is_admin,
                image: row.handled_employee_image,
                active: row.handled_employee_active,
                difficulty: row.handled_employee_difficulty
              } : null,
              products: []
            });
          }
          if (row.product_id) {
            ordersMap.get(row.order_id).products.push({
              id: row.product_id,
              product_name: row.product_name,
              price: row.product_price,
              image: row.product_image,
              day_of_week: row.day_of_week,
              amount: row.amount
            });
          }
        }

        return Array.from(ordersMap.values());
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_ORDERS') {
          throw new Error('Failed to fetch orders, no orders to fetch');
        }
        throw new Error('Failed to fetch orders, unexpected error occurred');
      }
    },
    getOrdersByDate: async (_parent: unknown, args: { date: string; }) => {
      const { date } = args;
      try {
        const result = await query(`
          SELECT 
          o.id AS order_id,
          o.price,
          o.paid,
          o.completed,
          o.order_placed_date,
          o.order_date,
          o.order_handled_date,
          o.payment_type,

          -- People data
          p.id AS person_id,
          p.first_name,
          p.last_name,

          -- Employees who created the order
          ec.people_id AS created_employee_id,
          ec.is_admin AS created_employee_is_admin,
          ec.image AS created_employee_image,
          ec.active AS created_employee_active,
          ec.difficulty AS created_employee_difficulty,

          -- Employees who handled the order
          eh.people_id AS handled_employee_id,
          eh.is_admin AS handled_employee_is_admin,
          eh.image AS handled_employee_image,
          eh.active AS handled_employee_active,
          eh.difficulty AS handled_employee_difficulty,

          -- Site data
          s.id AS site_id,
          s.name AS site_name,

          -- Product data with amount from orders_has_products
          po.id AS product_id,
          po.product_name,
          po.price AS product_price,
          po.image AS product_image,
          po.day_of_week,
          COALESCE(orders_has_products.amount, 0) AS amount      

          FROM "Baker"."orders" o
          LEFT JOIN "Baker"."people" p ON o.people_id = p.id
          LEFT JOIN "Baker"."employees" ec ON o.employees_created_order_id = ec.people_id
          LEFT JOIN "Baker"."employees" eh ON o.employees_handled_order_id = eh.people_id
          LEFT JOIN "Baker"."sites" s ON o.sites_id = s.id
          LEFT JOIN "Baker"."orders_has_products" orders_has_products ON orders_has_products.orders_id = o.id
          LEFT JOIN "Baker"."products" po ON orders_has_products.products_id = po.id
          WHERE order_date = $1
          ORDER BY o.id`, [date]
        );

        if (result.rows.length === 0) {
          throw new Error('NO_ORDERS');
        }

        const ordersMap = new Map();
        for (const row of result.rows) {
          if (!ordersMap.has(row.order_id)) {
            ordersMap.set(row.order_id, {
              id: row.order_id,
              price: row.price,
              paid: row.paid,
              completed: row.completed,
              order_placed_date: new Date(row.order_placed_date).toISOString(),
              order_date: new Date(row.order_date).toISOString(),
              order_handled_date: row.order_handled_date ? new Date(row.order_handled_date).toISOString() : null,
              payment_type: row.payment_type,
              people: row.person_id ? {
                id: row.person_id,
                first_name: row.first_name,
                last_name: row.last_name
              } : null,
              site: row.site_id ? {
                id: row.site_id,
                name: row.site_name
              } : null,
              employees_created_order: {
                people_id: row.created_employee_id,
                is_admin: row.created_employee_is_admin,
                image: row.created_employee_image,
                active: row.created_employee_active,
                difficulty: row.created_employee_difficulty
              },
              employees_handled_order: row.handled_employee_id ? {
                people_id: row.handled_employee_id,
                is_admin: row.handled_employee_is_admin,
                image: row.handled_employee_image,
                active: row.handled_employee_active,
                difficulty: row.handled_employee_difficulty
              } : null,
              products: []
            });
          }
          if (row.product_id) {
            ordersMap.get(row.order_id).products.push({
              id: row.product_id,
              product_name: row.product_name,
              price: row.product_price,
              image: row.product_image,
              day_of_week: row.day_of_week,
              amount: row.amount
            });
          }
        }

        return Array.from(ordersMap.values());
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_ORDERS') {
          throw new Error('Failed to fetch orders, no orders to fetch');
        }
        throw new Error('Failed to fetch orders, unexpected error occurred');
      }
    },
    getOrder: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args;
      try {
        const result = await query(`
          SELECT 
          o.id AS order_id,
          o.price,
          o.paid,
          o.completed,
          o.order_placed_date,
          o.order_date,
          o.order_handled_date,
          o.payment_type,

          -- People data
          p.id AS person_id,
          p.first_name,
          p.last_name,

          -- Employees who created the order
          ec.people_id AS created_employee_id,
          ec.is_admin AS created_employee_is_admin,
          ec.image AS created_employee_image,
          ec.active AS created_employee_active,
          ec.difficulty AS created_employee_difficulty,

          -- Employees who handled the order
          eh.people_id AS handled_employee_id,
          eh.is_admin AS handled_employee_is_admin,
          eh.image AS handled_employee_image,
          eh.active AS handled_employee_active,
          eh.difficulty AS handled_employee_difficulty,

          -- Site data
          s.id AS site_id,
          s.name AS site_name,

          -- Product data with amount from orders_has_products
          po.id AS product_id,
          po.product_name,
          po.price AS product_price,
          po.image AS product_image,
          po.day_of_week,
          COALESCE(orders_has_products.amount, 0) AS amount      

          FROM "Baker"."orders" o
          LEFT JOIN "Baker"."people" p ON o.people_id = p.id
          LEFT JOIN "Baker"."employees" ec ON o.employees_created_order_id = ec.people_id
          LEFT JOIN "Baker"."employees" eh ON o.employees_handled_order_id = eh.people_id
          LEFT JOIN "Baker"."sites" s ON o.sites_id = s.id
          LEFT JOIN "Baker"."orders_has_products" orders_has_products ON orders_has_products.orders_id = o.id
          LEFT JOIN "Baker"."products" po ON orders_has_products.products_id = po.id
          WHERE o.id = $1
          `, [id.toString()]
        );

        if (result.rows.length === 0) {
          throw new Error('NO_ORDER');
        }

        const orderMap = new Map();
        for (const row of result.rows) {
          if (!orderMap.has(row.order_id)) {
            orderMap.set(row.order_id, {
              id: row.order_id,
              price: row.price,
              paid: row.paid,
              completed: row.completed,
              order_placed_date: new Date(row.order_placed_date).toISOString(),
              order_date: new Date(row.order_date).toISOString(),
              order_handled_date: row.order_handled_date ? new Date(row.order_handled_date).toISOString() : null,
              payment_type: row.payment_type,
              people: row.person_id ? {
                id: row.person_id,
                first_name: row.first_name,
                last_name: row.last_name
              } : null,
              site: row.site_id ? {
                id: row.site_id,
                name: row.site_name
              } : null,
              employees_created_order: {
                people_id: row.created_employee_id,
                is_admin: row.created_employee_is_admin,
                image: row.created_employee_image,
                active: row.created_employee_active,
                difficulty: row.created_employee_difficulty
              },
              employees_handled_order: row.handled_employee_id ? {
                people_id: row.handled_employee_id,
                is_admin: row.handled_employee_is_admin,
                image: row.handled_employee_image,
                active: row.handled_employee_active,
                difficulty: row.handled_employee_difficulty
              } : null,
              products: []
            });
          }
          if (row.product_id) {
            orderMap.get(row.order_id).products.push({
              id: row.product_id,
              product_name: row.product_name,
              price: row.product_price,
              image: row.product_image,
              day_of_week: row.day_of_week,
              amount: row.amount
            });
          }
        }
        return Array.from(orderMap.values()).at(0);
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_ORDER') {
          throw new Error(`Failed to fetch order, no order with id ${id} exists`);
        }
        throw new Error('Failed to fetch order, unexpected error occurred');
      }
    },

  },
  Mutation: {
    createOrder: async (_: unknown, { order }: { order: OrderInput }) => {
      try {
        if (!order.people_id && !order.site_id) {
          throw new Error('NO_RECIPIENT')
        }
        if (order.people_id && order.site_id) {
          throw new Error('TO_MANY_RECIPIENTS')
        }

        const orderRepository = AppDataSource.getRepository(orders);
        const productRepository = AppDataSource.getRepository(products);
        const employeeRepository = AppDataSource.getRepository(employees);
        const orderHasProductsRepository = AppDataSource.getRepository(order_has_products);
        const validPaymentType = ["payconiq", "cash"];

        if ((!order.payment_type && order.paid) || (!validPaymentType.includes(order.payment_type) && order.paid)) {
          throw new Error("INVALID_PAYMENT_TYPE");
        }

        let order_handled_date: Date | undefined = undefined

        if (order.completed) {
          order_handled_date = new Date()
        }

        const employee = await employeeRepository.findOne({
          where: { people_id: order.employee_id }
        })

        if (!employee) throw new Error("NO_EMPLOYEE");
        if (!order.price) throw new Error("NO_PRICE");

        const newOrder = orderRepository.create({
          price: order.price,
          paid: order.paid,
          completed: order.completed,
          order_placed_date: new Date(),
          order_date: order.order_date,
          order_handled_date,
          payment_type: order.payment_type,
          created_by_employee: employee,
        })

        const savedOrder = await orderRepository.save(newOrder);

        for (const productInput of order.products) {
          const product = await productRepository.findOneBy({
            id: productInput.id,
          });

          if (!product) {
            throw new Error(`id ${productInput.id}`);
          }

          const orderHasProduct = orderHasProductsRepository.create({
            orders_id: savedOrder.id,
            products_id: product.id,
            amount: productInput.amount,
          });

          await orderHasProductsRepository.save(orderHasProduct);
        }

        const completeOrder = await orderRepository.findOne({
          where: { id: savedOrder.id },
          relations: [
            "person",
            "site",
            "created_by_employee",
            "handled_by_employee",
            "orderHasProducts",
            "orderHasProducts.product",
          ],
        });

        if (!completeOrder) {
          console.log('shit')
          throw new Error("SAVE_FAILED");
        }

        const productsWithAmount = completeOrder.orderHasProducts.map((orders_has_products) => ({
          id: orders_has_products.product.id,
          product_name: orders_has_products.product.product_name,
          price: orders_has_products.product.price,
          image: orders_has_products.product.image,
          day_of_week: orders_has_products.product.day_of_week,
          amount: orders_has_products.amount,
        }));

        return {
          id: completeOrder.id,
          price: completeOrder.price,
          paid: completeOrder.paid,
          completed: completeOrder.completed,
          order_placed_date: completeOrder.order_placed_date.toISOString(),
          order_date: completeOrder.order_date.toISOString(),
          order_handled_date: completeOrder.order_handled_date
            ? completeOrder.order_handled_date.toISOString()
            : null,
          payment_type: completeOrder.payment_type,
          people:
          {
            id: completeOrder.person.id,
            first_name: completeOrder.person.first_name,
            last_name: completeOrder.person.last_name,
          }
          ,
          employees_created_order: {
            people_id: completeOrder.created_by_employee.people_id,
            is_admin: completeOrder.created_by_employee.is_admin,
            image: completeOrder.created_by_employee.image,
            active: completeOrder.created_by_employee.active,
            difficulty: completeOrder.created_by_employee.difficulty,
          },
          employees_handled_order: {
            people_id: completeOrder.handled_by_employee.people_id,
            is_admin: completeOrder.handled_by_employee.is_admin,
            image: completeOrder.handled_by_employee.image,
            active: completeOrder.handled_by_employee.active,
            difficulty: completeOrder.handled_by_employee.difficulty,
          }
          ,
          site: {
            id: completeOrder.site.id,
            name: completeOrder.site.name,
          }
          ,
          products: productsWithAmount,
        };
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'INVALID_PAYMENT_TYPE') {
            throw new Error('Failed to create order, invalid payment type');
          }
          if (err.message === 'NO_RECIPIENT') {
            throw new Error('Failed to create order, no recipient was given set either people_id or site_id')
          }
          if (err.message === 'TO_MANY_RECIPIENTS') {
            throw new Error('Failed to create order, too many recipients were given set either people_id or site_id not both')
          }
          if (err.message.toString().includes("id")) {
            throw new Error(`Failed to create order, no product with ${err.message} exists`)
          }
          if (err.message === 'SAVE_FAILED') {
            throw new Error('Failed to create order, an error occurred while saving')
          }
          if (err.message === 'NO_PRICE') {
            throw new Error('Failed to create order, no price was given')
          }
          if (err.message === 'NO_EMPLOYEE') {
            throw new Error(`Failed to create order, no employee with id ${order.employee_id} exists`)
          }
        }
        throw new Error('Failed to create order, unexpected error occurred');
      }
    }
  }
};