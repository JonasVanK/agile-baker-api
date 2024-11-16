import { query } from '../../database/db';
import { Order } from '../../types';

export const defaultOrderResolvers = {
  Query:{
    getDefaultOrdersBySite: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (!id) {
          throw new Error('SITE_ID_NOT_SET');
        }
        if (id<1) {
          throw new Error('INVALID_ID');
        }
        const result = await query(
          `SELECT 
          e.id AS default_order_id, 
          e.sites_id AS site_id, 
          e.day_of_week, 
          q.id AS product_id, 
          q.product_name, 
          q.price, 
          q.image,
          p.amount
          FROM "Bakerij"."default_orders" e 
          LEFT JOIN "Bakerij"."default_orders_has_products" p ON e.id = p.default_orders_id 
          LEFT JOIN "Bakerij"."products" q ON p.products_id = q.id
          WHERE e.sites_id = $1`,
        [id.toString()]);
        const ordersMap = new Map();
        result.rows.forEach((row: { default_order_id: number; site_id: number; day_of_week: string; product_id: number; product_name: string; price: number; image: string; amount: number; }) => {
            const {
                default_order_id, 
                site_id, 
                day_of_week, 
                product_id, 
                product_name, 
                price, 
                image,
                amount
            } = row;
        
            if (!ordersMap.has(default_order_id)) {
              ordersMap.set(default_order_id, {
                id: default_order_id,
                site_id,
                day_of_week,
                products: []
              });
            }
        
            ordersMap.get(default_order_id).products.push({
              id: product_id,
              product_name,
              price,
              image,
              day_of_week,
              amount
            });
        });
        if (ordersMap.size === 0) {
          throw new Error('NO_DEFAULT_ORDERS');
        }
        return Array.from(ordersMap.values());
      } catch (err) {
        if (err instanceof Error && err.message === 'SITE_ID_NOT_SET') {
          throw new Error('set id to fetch values');
        }
        if (err instanceof Error && err.message === 'NO_DEFAULT_ORDERS') {
          throw new Error('No default orders to fetch');
        }
        if (err instanceof Error && err.message === 'INVALID_ID') {
          throw new Error(`${id  } is an invalid id`);
        }
        throw new Error('Failed to fetch default orders');
      }
    },
    getDefaultOrdersByDayOfWeek: async (_parent: unknown, args: { day_of_week: string; }) => {
      const { day_of_week } = args
      try {
        const dayOfWeeks = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday']
        if (!day_of_week) {
          throw new Error('DAY_OF_WEEK_NOT_SET');
        }
        if (!dayOfWeeks.includes(day_of_week)) {
          throw new Error('INVALID_DAY_OF_WEEK');
        }
        const result = await query(
          `SELECT 
          e.id AS default_order_id, 
          e.sites_id AS site_id, 
          e.day_of_week, 
          q.id AS product_id, 
          q.product_name, 
          q.price, 
          q.image,
          p.amount
          FROM "Bakerij"."default_orders" e 
          LEFT JOIN "Bakerij"."default_orders_has_products" p ON e.id = p.default_orders_id 
          LEFT JOIN "Bakerij"."products" q ON p.products_id = q.id
          WHERE e.day_of_week = $1`,
        [day_of_week]),
         ordersMap = new Map();
        result.rows.forEach((row: { default_order_id: number; site_id: number; day_of_week: string; product_id: number; product_name: string; price: number; image: string; amount: number; }) => {
            const {
                default_order_id, 
                site_id, 
                day_of_week, 
                product_id, 
                product_name, 
                price, 
                image,
                amount
            } = row;
        
            if (!ordersMap.has(default_order_id)) {
              ordersMap.set(default_order_id, {
                id: default_order_id,
                site_id,
                day_of_week,
                products: []
              });
            }
        
            ordersMap.get(default_order_id).products.push({
              id: product_id,
              product_name,
              price,
              image,
              day_of_week,
              amount
            });
        });
        if (ordersMap.size === 0) {
          throw new Error('NO_DEFAULT_ORDERS');
        }
        return Array.from(ordersMap.values());
      } catch (err) {
        if (err instanceof Error && err.message === 'DAY_OF_WEEK_NOT_SET') {
          throw new Error('set day_of_week to fetch values');
        }
        if (err instanceof Error && err.message === 'NO_DEFAULT_ORDERS') {
          throw new Error('No default orders to fetch');
        }
        if (err instanceof Error && err.message === 'INVALID_DAY_OF_WEEK') {
          throw new Error(`${day_of_week  } is an invalid day_of_week`);
        }
        throw new Error('Failed to fetch default orders');
      }
    },
    getDefaultOrder: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (!id) {
          throw new Error('ID_NOT_SET');
        }
        if (id<1) {
          throw new Error('INVALID_ID');
        }
        const result = await query(
          `SELECT 
          e.id AS default_order_id, 
          e.sites_id AS site_id, 
          e.day_of_week, 
          q.id AS product_id, 
          q.product_name, 
          q.price, 
          q.image,
          p.amount
          FROM "Bakerij"."default_orders" e 
          LEFT JOIN "Bakerij"."default_orders_has_products" p ON e.id = p.default_orders_id 
          LEFT JOIN "Bakerij"."products" q ON p.products_id = q.id
          WHERE e.id = $1`,
        [id.toString()]);
        if (result.rows.length === 0) {
          throw new Error('NO_DEFAULT_ORDER');
        }
        const ordersMap = new Map<number, Order>();
        result.rows.forEach((row: { default_order_id: number; site_id: number; day_of_week: string; product_id: number; product_name: string; price: number; image: string; amount: number; }) => {
            const {
                default_order_id, 
                site_id, 
                day_of_week, 
                product_id, 
                product_name, 
                price, 
                image,
                amount
            } = row;
        
            if (!ordersMap.has(default_order_id)) {
              ordersMap.set(default_order_id, {
                id: default_order_id,
                site_id,
                day_of_week,
                products: []
              });
            }
            const order = ordersMap.get(default_order_id);
            if (order) {
              order.products.push({
              id: product_id,
              product_name,
              price,
              image,
              day_of_week,
              amount
            });
            }
            
        });
        return Array.from(ordersMap.values()).at(0)
      } catch (err) {
        if (err instanceof Error && err.message === 'ID_NOT_SET') {
          throw new Error('set id to fetch values');
        }
        if (err instanceof Error && err.message === 'NO_DEFAULT_ORDER') {
          throw new Error(`No default order with id ${  id  } to fetch`);
        }
        if (err instanceof Error && err.message === 'INVALID_ID') {
          throw new Error(`${id  } is an invalid id`);
        }
        throw new Error('Failed to fetch default order');
      }
    },
  }
};