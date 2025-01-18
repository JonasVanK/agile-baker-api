import { employees } from '../../entities/employeesEntity';
import { orders } from '../../entities/ordersEntity';
import { order_has_products } from '../../entities/orderHasProductsEntity';
import { products } from '../../entities/productsEntity';
import AppDataSource from '../../ormconfig';
import { AuthenticatedRequest, Employee, ID, OrderCompletedUpdate, OrderInput, People, Site } from '../../types';
import { CheckDateTime, CheckNumericField, UserIsAdmin, ValidateOrderCompletedUpdate, ValidateOrderInput } from '../../utils/validator';
import { people } from '../../entities/peopleEntity';
import { sites } from '../../entities/sitesEntity';
import { orderAccess } from '../../services/dependencyInjectionService';
import { databaseErrorResolver } from '../../utils/errorGenerator';

export const orderResolvers = {
  Query: {
    getOrders: async () => {
      try {
        return orderAccess.orders();
      } catch (err) {
        databaseErrorResolver(
          err,
          "Failed to fetch orders, unexpected error occurred"
        );
      }
    },
    getOrdersByDate: async (_parent: unknown, { date }: { date: string }) => {
      try {
        try {
          CheckDateTime(date, true, true, undefined);
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(`Failed to fetch orders, ${err.message}`);
          }
        }
        return orderAccess.ordersByDate(date);
      } catch (err) {
        databaseErrorResolver(
          err,
          "Failed to fetch orders, unexpected error occurred"
        );
      }
    },
    getOrdersBySite: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(`Failed to fetch orders, ${id} is an invalid id`);
        }
        return orderAccess.orderBySite(id);
      } catch (err) {
        databaseErrorResolver(
          err,
          "Failed to fetch orders, unexpected error occurred"
        );
      }
    },
    getOrder: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(`Failed to fetch order, ${id} is an invalid id`);
        }
        return orderAccess.orderById(id);
      } catch (err) {
        databaseErrorResolver(
          err,
          "Failed to fetch order, unexpected error occurred"
        );
      }
    },
  },
  Mutation: {
    createOrder: async (_: unknown, { order }: { order: OrderInput }) => {
      try {
        ValidateOrderInput(order);

        const entityManager = AppDataSource.manager;
        const orderRepository = AppDataSource.getRepository(orders);
        const productRepository = AppDataSource.getRepository(products);
        const employeeRepository = AppDataSource.getRepository(employees);
        const orderHasProductsRepository =
          AppDataSource.getRepository(order_has_products);
        const siteRepository = AppDataSource.getRepository(sites);
        const peopleRepository = AppDataSource.getRepository(people);

        return await entityManager.transaction(async () => {
          let site: Site | undefined = undefined;
          let customer: People | undefined = undefined;
          if (order.site_id) {
            const tempSite = await siteRepository.findOne({
              where: { id: order.site_id },
            });

            if (tempSite) site = tempSite;
            else {
              throw new Error(
                `Failed to create order, no site with id ${order.site_id}`
              );
            }
          } else {
            if (order.first_name && order.last_name) {
              order.first_name = order.first_name.toLowerCase();
              order.last_name = order.last_name.toLowerCase();
              const tempCustomer = await peopleRepository.findOne({
                where: {
                  first_name: order.first_name,
                  last_name: order.last_name,
                },
              });
              if (tempCustomer) customer = tempCustomer;
              else {
                const newPerson = await peopleRepository.create({
                  first_name: order.first_name,
                  last_name: order.last_name,
                });
                customer = await peopleRepository.save(newPerson);
              }
            }
          }

          let order_handled_date: Date | undefined = undefined;
          let handled_by_employee: Employee | undefined = undefined;

          const employee = await employeeRepository.findOne({
            where: { people_id: order.employee_id },
          });

          if (!employee)
            throw new Error(
              `Failed to create order, no employee with id ${order.employee_id} exists`
            );
          if (!order.price)
            throw new Error("Failed to create order, no price was given");

          if (order.completed && employee) {
            order_handled_date = new Date();
            handled_by_employee = employee;
          }
          const orderReadyBy = new Date(order.order_date);
          orderReadyBy.setUTCHours(0, 0, 0, 101);
          const newOrder = orderRepository.create({
            price: order.price,
            paid: order.paid,
            completed: order.completed,
            order_placed_date: new Date(),
            order_date: orderReadyBy.toISOString(),
            order_handled_date,
            payment_type: order.payment_type,
            created_by_employee: employee,
            handled_by_employee,
            person: customer,
            site,
          });

          const savedOrder = await orderRepository.save(newOrder);

          for (const productInput of order.products) {
            const product = await productRepository.findOneBy({
              id: productInput.id,
            });

            if (!product) {
              throw new Error(
                `Failed to create order, no product with id ${productInput.id} exists`
              );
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
            throw new Error(
              "Failed to create order, an error occurred while saving"
            );
          }

          const productsWithAmount = completeOrder.orderHasProducts.map(
            (orders_has_products) => ({
              id: orders_has_products.product.id,
              product_name: orders_has_products.product.product_name,
              price: orders_has_products.product.price,
              image: orders_has_products.product.image,
              day_of_week: orders_has_products.product.day_of_week,
              amount: orders_has_products.amount,
            })
          );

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
            people: completeOrder.person
              ? {
                  id: completeOrder.person.id,
                  first_name: completeOrder.person.first_name,
                  last_name: completeOrder.person.last_name,
                }
              : null,
            employees_created_order: {
              people_id: completeOrder.created_by_employee.people_id,
              is_admin: completeOrder.created_by_employee.is_admin,
              image: completeOrder.created_by_employee.image,
              active: completeOrder.created_by_employee.active,
              difficulty: completeOrder.created_by_employee.difficulty,
            },
            employees_handled_order: completeOrder.handled_by_employee
              ? {
                  people_id: completeOrder.handled_by_employee.people_id,
                  is_admin: completeOrder.handled_by_employee.is_admin,
                  image: completeOrder.handled_by_employee.image,
                  active: completeOrder.handled_by_employee.active,
                  difficulty: completeOrder.handled_by_employee.difficulty,
                }
              : null,
            site: completeOrder.site
              ? {
                  id: completeOrder.site.id,
                  name: completeOrder.site.name,
                }
              : null,
            products: productsWithAmount,
          };
        });
      } catch (err) {
        databaseErrorResolver(
          err,
          "Failed to create order, unexpected error occurred"
        );
      }
    },
    createOrdersByDefaultOrders: async () => {
      try {
        return await orderAccess.createOrdersBySite();
      } catch {
        throw new Error(`Failed to create orders`);
      }
    },

    deleteOrder: async (_: unknown, { id }: ID, context: { raw: AuthenticatedRequest }) => {
          try {
            const user = context.raw.user;
    
            try {
              UserIsAdmin(user)
            } catch (err) {
              if (err instanceof Error) {
                throw new Error(
                  `Failed to delete order, ${err.message}`
                );
              }
            }
    
            return await orderAccess.deleteOrder(id);
    
          } catch (err) {
            databaseErrorResolver(err, 'Failed to delete order, unexpected error occurred')
          }
        },

    updateOrderCompleted: async (_: unknown, { orderCompletedUpdate }: { orderCompletedUpdate: OrderCompletedUpdate }) => {
      ValidateOrderCompletedUpdate(orderCompletedUpdate, "update")
      return await orderAccess.updateOrderCompleted(orderCompletedUpdate)
    }
  }
};
