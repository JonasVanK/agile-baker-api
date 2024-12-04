import { orders } from "../../entities/ordersEntity";
import { Order } from "../../types/index";
import { OrderMapperInterface } from "./interfaces";

export class OrderMapperImplementation implements OrderMapperInterface {
    ordersMapper(result: orders[]): Order[] {
        return result.map((order) => this.orderMapper(order));
    }
    orderMapper(order: orders): Order {
        const mappedOrder: Order = {
            id: order.id,
            price: order.price,
            paid: order.paid,
            completed: order.completed,
            order_placed_date: new Date(order.order_placed_date).toISOString(),
            order_date: new Date(order.order_date).toISOString(),
            order_handled_date: order.order_handled_date ? new Date(order.order_handled_date).toISOString() : null,
            payment_type: order.payment_type,
            people: order.person?.id ? {
              id: order.person.id,
              first_name: order.person.first_name,
              last_name: order.person.last_name,
            } : null,
            site: order.site?.id ? {
              id: order.site.id,
              name: order.site.name,
            } : null,
            employees_created_order: {
              people_id: order.created_by_employee.people_id,
              is_admin: order.created_by_employee.is_admin,
              image: order.created_by_employee.image,
              active: order.created_by_employee.active,
              difficulty: order.created_by_employee.difficulty,
              first_name: order.created_by_employee.person.first_name,
              last_name:order.created_by_employee.person.last_name,
            },
            employees_handled_order: order.handled_by_employee?.people_id ? {
              people_id: order.handled_by_employee.people_id,
              is_admin: order.handled_by_employee.is_admin,
              image: order.handled_by_employee.image,
              active: order.handled_by_employee.active,
              difficulty: order.handled_by_employee.difficulty,
              first_name: order.handled_by_employee.person.first_name,
              last_name:order.handled_by_employee.person.last_name,
            } : null,
            products: [],
          };
          if (order.orderHasProducts && Array.isArray(order.orderHasProducts)) {
            for (const orderHasProduct of order.orderHasProducts) {
              if (orderHasProduct.product) {
                mappedOrder.products.push({
                  id: orderHasProduct.product.id,
                  product_name: orderHasProduct.product.product_name,
                  price: orderHasProduct.product.price,
                  image: orderHasProduct.product.image,
                  day_of_week: orderHasProduct.product.day_of_week.toString(),
                  amount: orderHasProduct.amount,
                });
              }
            }
          }
        return mappedOrder
    }
  
}
