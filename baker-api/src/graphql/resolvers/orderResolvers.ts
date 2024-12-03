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
        const orderRepository = AppDataSource.getRepository(orders)
        const result = await orderRepository.find({
          relations: [
            "person",
            "created_by_employee",
            "created_by_employee.person",
            "handled_by_employee",
            "handled_by_employee.person",
            "site",
            "orderHasProducts",
            "orderHasProducts.product",
          ],
        });

        if (result.length === 0) {
          throw new Error('Failed to fetch orders, no orders to fetch');
        }

        const ordersMap = new Map();
        for (const row of result) {
          // Check of de huidige order al bestaat in de Map
          if (!ordersMap.has(row.id)) {
            ordersMap.set(row.id, {
              id: row.id,
              price: row.price,
              paid: row.paid,
              completed: row.completed,
              order_placed_date: new Date(row.order_placed_date).toISOString(),
              order_date: new Date(row.order_date).toISOString(),
              order_handled_date: row.order_handled_date ? new Date(row.order_handled_date).toISOString() : null,
              payment_type: row.payment_type,
              people: row.person?.id ? {
                id: row.person.id,
                first_name: row.person.first_name,
                last_name: row.person.last_name,
              } : null,
              site: row.site?.id ? {
                id: row.site.id,
                name: row.site.name,
              } : null,
              employees_created_order: {
                people_id: row.created_by_employee.people_id,
                is_admin: row.created_by_employee.is_admin,
                image: row.created_by_employee.image,
                active: row.created_by_employee.active,
                difficulty: row.created_by_employee.difficulty,
              },
              employees_handled_order: row.handled_by_employee?.people_id ? {
                people_id: row.handled_by_employee.people_id,
                is_admin: row.handled_by_employee.is_admin,
                image: row.handled_by_employee.image,
                active: row.handled_by_employee.active,
                difficulty: row.handled_by_employee.difficulty,
              } : null,
              products: [], // Initialiseer een lege lijst voor producten
            });
          }

          // Itereer door de producten in de huidige orderHasProducts
          if (row.orderHasProducts && Array.isArray(row.orderHasProducts)) {
            for (const orderHasProduct of row.orderHasProducts) {
              if (orderHasProduct.product) {
                ordersMap.get(row.id).products.push({
                  id: orderHasProduct.product.id,
                  product_name: orderHasProduct.product.product_name,
                  price: orderHasProduct.product.price,
                  image: orderHasProduct.product.image,
                  day_of_week: orderHasProduct.product.day_of_week,
                  amount: orderHasProduct.amount,
                });
              }
            }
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
        const order_date = new Date(date)
        const orderRepository = AppDataSource.getRepository(orders)
        const result = await orderRepository.find({
          where: { order_date },
          relations: [
            "person",
            "created_by_employee",
            "created_by_employee.person",
            "handled_by_employee",
            "handled_by_employee.person",
            "site",
            "orderHasProducts",
            "orderHasProducts.product",
          ],
        });

        if (result.length === 0) {
          throw new Error('Failed to fetch orders, no orders to fetch');
        }

        const ordersMap = new Map();
        for (const row of result) {
          // Check of de huidige order al bestaat in de Map
          if (!ordersMap.has(row.id)) {
            ordersMap.set(row.id, {
              id: row.id,
              price: row.price,
              paid: row.paid,
              completed: row.completed,
              order_placed_date: new Date(row.order_placed_date).toISOString(),
              order_date: new Date(row.order_date).toISOString(),
              order_handled_date: row.order_handled_date ? new Date(row.order_handled_date).toISOString() : null,
              payment_type: row.payment_type,
              people: row.person?.id ? {
                id: row.person.id,
                first_name: row.person.first_name,
                last_name: row.person.last_name,
              } : null,
              site: row.site?.id ? {
                id: row.site.id,
                name: row.site.name,
              } : null,
              employees_created_order: {
                people_id: row.created_by_employee.people_id,
                is_admin: row.created_by_employee.is_admin,
                image: row.created_by_employee.image,
                active: row.created_by_employee.active,
                difficulty: row.created_by_employee.difficulty,
              },
              employees_handled_order: row.handled_by_employee?.people_id ? {
                people_id: row.handled_by_employee.people_id,
                is_admin: row.handled_by_employee.is_admin,
                image: row.handled_by_employee.image,
                active: row.handled_by_employee.active,
                difficulty: row.handled_by_employee.difficulty,
              } : null,
              products: [], // Initialiseer een lege lijst voor producten
            });
          }

          // Itereer door de producten in de huidige orderHasProducts
          if (row.orderHasProducts && Array.isArray(row.orderHasProducts)) {
            for (const orderHasProduct of row.orderHasProducts) {
              if (orderHasProduct.product) {
                ordersMap.get(row.id).products.push({
                  id: orderHasProduct.product.id,
                  product_name: orderHasProduct.product.product_name,
                  price: orderHasProduct.product.price,
                  image: orderHasProduct.product.image,
                  day_of_week: orderHasProduct.product.day_of_week,
                  amount: orderHasProduct.amount,
                });
              }
            }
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
        const orderRepository = AppDataSource.getRepository(orders)
        const result = await orderRepository.findOne({
          where: { id },
          relations: [
            "person",
            "created_by_employee",
            "created_by_employee.person",
            "handled_by_employee",
            "handled_by_employee.person",
            "site",
            "orderHasProducts",
            "orderHasProducts.product",
          ],
        });

        if (!result) {
          throw new Error(`Failed to fetch order, no order with id ${id} exists`);
        }

        const order = {
          id: result.id,
          price: result.price,
          paid: result.paid,
          completed: result.completed,
          order_placed_date: result.order_placed_date.toISOString(),
          order_date: result.order_date.toISOString(),
          order_handled_date: result.order_handled_date
            ? result.order_handled_date.toISOString()
            : null,
          payment_type: result.payment_type || null,
          people: result.person
            ? {
              id: result.person.id,
              first_name: result.person.first_name,
              last_name: result.person.last_name,
            }
            : null,
          employees_created_order: {
            people_id: result.created_by_employee.people_id,
            is_admin: result.created_by_employee.is_admin,
            image: result.created_by_employee.image,
            active: result.created_by_employee.active,
            difficulty: result.created_by_employee.difficulty,
          },
          employees_handled_order: result.handled_by_employee
            ? {
              people_id: result.handled_by_employee.people_id,
              is_admin: result.handled_by_employee.is_admin,
              image: result.handled_by_employee.image,
              active: result.handled_by_employee.active,
              difficulty: result.handled_by_employee.difficulty,
            }
            : null,
          site: result.site
            ? {
              id: result.site.id,
              name: result.site.name,
            }
            : null,
          products: result.orderHasProducts.map((orderHasProduct) => ({
            id: orderHasProduct.product.id,
            product_name: orderHasProduct.product.product_name,
            price: orderHasProduct.product.price,
            image: orderHasProduct.product.image,
            day_of_week: orderHasProduct.product.day_of_week,
            amount: orderHasProduct.amount,
          })),
        };

        return order;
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

            if (tempSite)
              site = tempSite
            else {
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