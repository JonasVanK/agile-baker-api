import { query } from '../../database/db';
import { employees } from '../../entities/employeesEntity';
import { orders } from '../../entities/ordersEntity';
import { order_has_products } from '../../entities/orderHasProductsEntity';
import { products } from '../../entities/productsEntity';
import AppDataSource from '../../ormconfig';
import { Employee, ID, OrderInput, People, Site } from '../../types';
import { CheckDateTime, CheckNumericField, ValidateOrderInput } from '../../utils/validator';
import { people } from '../../entities/peopleEntity';
import { sites } from '../../entities/sitesEntity';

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
          throw new Error('Failed to fetch orders, no orders to fetch');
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
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch orders, unexpected error occurred');
      }
    },
    getOrdersByDate: async (_parent: unknown, { date }: { date: string; }) => {
      try {
        try {
          CheckDateTime(date, true, true, undefined)
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(`Failed to fetch orders, ${err.message}`)
          }
        }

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
          throw new Error('Failed to fetch orders, no orders to fetch');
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
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch orders, unexpected error occurred');
      }
    },
    getOrder: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(`Failed to fetch order, ${id} is an invalid id`);
        }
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
          throw new Error(`Failed to fetch order, no order with id ${id} exists`);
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
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch order, unexpected error occurred');
      }
    },
  },
  Mutation: {
    createOrder: async (_: unknown, { order }: { order: OrderInput }) => {
      try {
        ValidateOrderInput(order)

        const entityManager = AppDataSource.manager;
        const orderRepository = AppDataSource.getRepository(orders);
        const productRepository = AppDataSource.getRepository(products);
        const employeeRepository = AppDataSource.getRepository(employees);
        const orderHasProductsRepository = AppDataSource.getRepository(order_has_products);
        const siteRepository = AppDataSource.getRepository(sites)
        const peopleRepository = AppDataSource.getRepository(people)

        return await entityManager.transaction(async () => {
          let site: Site | undefined = undefined
          let customer: People | undefined = undefined
          if (order.site_id) {
            const tempSite = await siteRepository.findOne({ where: { id: order.site_id } })
            console.log(tempSite)

            if (tempSite)
              site = tempSite
            else {
              console.log('shit')
              throw new Error(`Failed to create order, no site with id ${order.site_id}`)
            }
          } else {
            order.first_name = order.first_name.toLowerCase()
            order.last_name = order.last_name.toLowerCase()
            const tempCustomer = await peopleRepository.findOne({ where: { first_name: order.first_name, last_name: order.last_name } })
            if (tempCustomer)
              customer = tempCustomer
            else {
              const newPerson = await peopleRepository.create({
                first_name: order.first_name,
                last_name: order.last_name
              })
              customer = await peopleRepository.save(newPerson)
            }
          }

          let order_handled_date: Date | undefined = undefined
          let handled_by_employee: Employee | undefined = undefined

          const employee = await employeeRepository.findOne({
            where: { people_id: order.employee_id }
          })

          if (!employee)
            throw new Error(`Failed to create order, no employee with id ${order.employee_id} exists`)
          if (!order.price)
            throw new Error('Failed to create order, no price was given')

          if (order.completed && employee) {
            order_handled_date = new Date()
            handled_by_employee = employee
          }

          const newOrder = orderRepository.create({
            price: order.price,
            paid: order.paid,
            completed: order.completed,
            order_placed_date: new Date(),
            order_date: order.order_date,
            order_handled_date,
            payment_type: order.payment_type,
            created_by_employee: employee,
            handled_by_employee,
            person: customer,
            site
          })

          const savedOrder = await orderRepository.save(newOrder);

          for (const productInput of order.products) {
            const product = await productRepository.findOneBy({
              id: productInput.id,
            });

            if (!product) {
              throw new Error(`Failed to create order, no product with id ${productInput.id} exists`)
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
            throw new Error('Failed to create order, an error occurred while saving')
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
            people: completeOrder.person ?
              {
                id: completeOrder.person.id,
                first_name: completeOrder.person.first_name,
                last_name: completeOrder.person.last_name,
              } : null
            ,
            employees_created_order: {
              people_id: completeOrder.created_by_employee.people_id,
              is_admin: completeOrder.created_by_employee.is_admin,
              image: completeOrder.created_by_employee.image,
              active: completeOrder.created_by_employee.active,
              difficulty: completeOrder.created_by_employee.difficulty,
            },
            employees_handled_order: completeOrder.handled_by_employee ? {
              people_id: completeOrder.handled_by_employee.people_id,
              is_admin: completeOrder.handled_by_employee.is_admin,
              image: completeOrder.handled_by_employee.image,
              active: completeOrder.handled_by_employee.active,
              difficulty: completeOrder.handled_by_employee.difficulty,
            } : null
            ,
            site: completeOrder.site ? {
              id: completeOrder.site.id,
              name: completeOrder.site.name,
            } : null
            ,
            products: productsWithAmount,
          };
        })
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to create order, unexpected error occurred');
      }
    }
  }
};