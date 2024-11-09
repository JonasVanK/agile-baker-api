import { isUndefined } from 'util';
import { query } from '../../database/db';

export const orderResolvers = {
  Query: {
    getOrders: async () => {
      try {
        const result = await query(`
          SELECT
            o.id,
            o.price,
            o.payed,
            o.completed,
            o.order_placed_date,
            o.order_handeled_date,
            o.payment_type,
            p.id as people_id,
            p.first_name,
            p.last_name,
            e1.people_id as created_by_employee_id,
            e1.is_admin as created_by_is_admin,
            e1.image as created_by_image,
            e1.active as created_by_active,
            e1.difficulty as created_by_difficulty,
            e2.people_id as handled_by_employee_id,
            e2.is_admin as handled_by_is_admin,
            e2.image as handled_by_image,
            e2.active as handled_by_active,
            e2.difficulty as handled_by_difficulty,
            s.id as site_id,
            s.name as site_name,
            pr.id as product_id,
            pr.product_name,
            pr.price as product_price,
            pr.image as product_image,
            pr.day_of_week as product_day_of_week
          FROM "Bakerij"."orders" o
          LEFT JOIN "Bakerij"."people" p ON o.people_id = p.id
          LEFT JOIN "Bakerij"."employees" e1 ON o.employees_created_order_id = e1.people_id
          LEFT JOIN "Bakerij"."employees" e2 ON o.employees_handeled_order_id = e2.people_id
          LEFT JOIN "Bakerij"."sites" s ON o.sites_id = s.id
          LEFT JOIN "Bakerij"."orders_has_products" ohp ON o.id = ohp.orders_id
          LEFT JOIN "Bakerij"."products" pr ON ohp.products_id = pr.id;
        `);

        if (result.rows.length === 0) {
          throw new Error('NO_ORDERS');
        }

        // Group products by order
        const orders = result.rows.reduce((acc: any[], row: any) => {
          const existingOrder = acc.find((order) => order.id === row.id);
          if (existingOrder) {
            existingOrder.products.push({
              id: row.product_id,
              product_name: row.product_name,
              price: row.product_price,
              image: row.product_image,
              day_of_week: row.product_day_of_week,
            });
          
        }else if(!existingOrder?.employees_handeled_order){
          acc.push({
            id: row.id,
            price: row.price,
            payed: row.payed,
            completed: row.completed,
            order_placed_date: row.order_placed_date,
            order_handeled_date: row.order_handeled_date,
            payment_type: row.payment_type,
            people: {
              id: row.people_id,
              first_name: row.first_name,
              last_name: row.last_name,
            },
            employees_created_order: {
              people_id: row.created_by_employee_id,
              is_admin: row.created_by_is_admin,
              image: row.created_by_image,
              active: row.created_by_active,
              difficulty: row.created_by_difficulty,
            },           
            site: {
              id: row.site_id,
              name: row.site_name,
            },
            products: [
              {
                id: row.product_id,
                product_name: row.product_name,
                price: row.product_price,
                image: row.product_image,
                day_of_week: row.product_day_of_week,
              },
            ],
          });
        }
          else {
            acc.push({
              id: row.id,
              price: row.price,
              payed: row.payed,
              completed: row.completed,
              order_placed_date: row.order_placed_date,
              order_handeled_date: row.order_handeled_date,
              payment_type: row.payment_type,
              people: {
                id: row.people_id,
                first_name: row.first_name,
                last_name: row.last_name,
              },
              employees_created_order: {
                people_id: row.created_by_employee_id,
                is_admin: row.created_by_is_admin,
                image: row.created_by_image,
                active: row.created_by_active,
                difficulty: row.created_by_difficulty,
              },
              employees_handeled_order: {
                people_id: row.handled_by_employee_id,
                is_admin: row.handled_by_is_admin,
                image: row.handled_by_image,
                active: row.handled_by_active,
                difficulty: row.handled_by_difficulty,
              },
              site: {
                id: row.site_id,
                name: row.site_name,
              },
              products: [
                {
                  id: row.product_id,
                  product_name: row.product_name,
                  price: row.product_price,
                  image: row.product_image,
                  day_of_week: row.product_day_of_week,
                },
              ],
            });
          }
          return acc;
        }, []);

        return orders;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_ORDERS') {
          throw new Error('no orders to fetch');
        }
        throw new Error(err as string);
        throw new Error('Failed to fetch orders');
      }
    },
  },
};

export default orderResolvers;
