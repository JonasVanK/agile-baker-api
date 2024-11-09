import { query } from '../../database/db';

export const defaultOrderResolvers = {
  Query:{
    getDefaultOrdersBySite: async (_parent: any, args: { site_id: number; }) => {
        const { site_id } = args
        console.log(site_id)
        try {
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
            [site_id]);
            console.log(result)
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
        if (err instanceof Error && err.message === 'NO_DEFAULT_ORDERS') {
          throw new Error('No default orders to fetch');
        }
        throw new Error('Failed to fetch default orders');
      }
    }
  }
};