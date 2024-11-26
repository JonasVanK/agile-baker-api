import { query } from '../../database/db';
import { Order } from '../../types';

export const defaultOrderResolvers = {
  Query: {
    getDefaultOrdersBySite: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (!id) {
          throw new Error('SITE_ID_NOT_SET');
        }
        if (id < 1) {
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
          FROM "Baker"."default_orders" e 
          LEFT JOIN "Baker"."default_orders_has_products" p ON e.id = p.default_orders_id 
          LEFT JOIN "Baker"."products" q ON p.products_id = q.id
          WHERE e.sites_id = $1`,
          [id.toString()]);

        const defaultOrdersMap = new Map();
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

          if (!defaultOrdersMap.has(default_order_id)) {
            defaultOrdersMap.set(default_order_id, {
              id: default_order_id,
              site_id,
              day_of_week,
              products: []
            });
          }

          defaultOrdersMap.get(default_order_id).products.push({
            id: product_id,
            product_name,
            price,
            image,
            day_of_week,
            amount
          });
        });

        if (defaultOrdersMap.size === 0) {
          throw new Error('NO_DEFAULT_ORDERS');
        }

        return Array.from(defaultOrdersMap.values());
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'SITE_ID_NOT_SET') {
            throw new Error('Failed to fetch default orders, set id to fetch default orders');
          }
          if (err.message === 'NO_DEFAULT_ORDERS') {
            throw new Error('Failed to fetch default orders, no default orders to fetch');
          }
          if (err.message === 'INVALID_ID') {
            throw new Error(`Failed to fetch default orders, ${id} is an invalid id`);
          }
        }
        throw new Error('Failed to fetch default orders, unexpected error occurred');
      }
    },
    getDefaultOrdersByDayOfWeek: async (_parent: unknown, args: { day_of_week: string; }) => {
      const { day_of_week } = args
      try {
        const daysOfWeeks = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

        if (!day_of_week) {
          throw new Error('DAY_OF_WEEK_NOT_SET');
        }
        if (!daysOfWeeks.includes(day_of_week)) {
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
          FROM "Baker"."default_orders" e 
          LEFT JOIN "Baker"."default_orders_has_products" p ON e.id = p.default_orders_id 
          LEFT JOIN "Baker"."products" q ON p.products_id = q.id
          WHERE e.day_of_week = $1`,
          [day_of_week]);

        const defaultOrdersMap = new Map();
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

          if (!defaultOrdersMap.has(default_order_id)) {
            defaultOrdersMap.set(default_order_id, {
              id: default_order_id,
              site_id,
              day_of_week,
              products: []
            });
          }

          defaultOrdersMap.get(default_order_id).products.push({
            id: product_id,
            product_name,
            price,
            image,
            day_of_week,
            amount
          });
        });

        if (defaultOrdersMap.size === 0) {
          throw new Error('NO_DEFAULT_ORDERS');
        }

        return Array.from(defaultOrdersMap.values());
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'DAY_OF_WEEK_NOT_SET') {
            throw new Error('Failed to fetch default orders, set day_of_week to fetch default orders');
          }
          if (err.message === 'NO_DEFAULT_ORDERS') {
            throw new Error('Failed to fetch default orders, no default orders to fetch');
          }
          if (err.message === 'INVALID_DAY_OF_WEEK') {
            throw new Error(`Failed to fetch default orders, ${day_of_week} is an invalid day_of_week`);
          }
        }
        throw new Error('Failed to fetch default orders, unexpected error occurred');
      }
    },
    getDefaultOrder: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (!id) {
          throw new Error('ID_NOT_SET');
        }
        if (id < 1) {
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
          FROM "Baker"."default_orders" e 
          LEFT JOIN "Baker"."default_orders_has_products" p ON e.id = p.default_orders_id 
          LEFT JOIN "Baker"."products" q ON p.products_id = q.id
          WHERE e.id = $1`,
          [id.toString()]);

        if (result.rows.length === 0) {
          throw new Error('NO_DEFAULT_ORDER');
        }

        const defaultOrderMap = new Map<number, Order>();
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

          if (!defaultOrderMap.has(default_order_id)) {
            defaultOrderMap.set(default_order_id, {
              id: default_order_id,
              site_id,
              day_of_week,
              products: []
            });
          }

          const order = defaultOrderMap.get(default_order_id);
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

        return Array.from(defaultOrderMap.values()).at(0)
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'ID_NOT_SET') {
            throw new Error('Failed to fetch default order, set id to fetch default order');
          }
          if (err.message === 'NO_DEFAULT_ORDER') {
            throw new Error(`Failed to fetch default order, no default order with id ${id} exists`);
          }
          if (err.message === 'INVALID_ID') {
            throw new Error(`Failed to fetch default order, ${id} is an invalid id`);
          }
        }
        throw new Error('Failed to fetch default order, unexpected error occurred');
      }
    },
  }
};