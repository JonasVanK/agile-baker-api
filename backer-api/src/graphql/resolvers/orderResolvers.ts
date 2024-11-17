import { query } from '../../database/db';

export const orderResolvers = {
  Query: {
    getOrders: async () => {
      try {
        const result = await query(`
    SELECT 
      o.id AS order_id,
      o.price,
      o.payed,
      o.completed,
      o.order_placed_date,
      o.order_date,
      o.order_handeled_date,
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
      COALESCE(ohp.amount, 0) AS amount      

    FROM "Bakerij"."orders" o
    LEFT JOIN "Bakerij"."people" p ON o.people_id = p.id
    LEFT JOIN "Bakerij"."employees" ec ON o.employees_created_order_id = ec.people_id
    LEFT JOIN "Bakerij"."employees" eh ON o.employees_handeled_order_id = eh.people_id
    LEFT JOIN "Bakerij"."sites" s ON o.sites_id = s.id
    LEFT JOIN "Bakerij"."orders_has_products" ohp ON ohp.orders_id = o.id
    LEFT JOIN "Bakerij"."products" po ON ohp.products_id = po.id
    ORDER BY o.id;
  `);
        if (result.rows.length === 0) {
          throw new Error('NO_ORDERS');
        }

        // Groepeer de resultaten op basis van order_id
        const ordersMap = new Map();
        for (const row of result.rows) {
          if (!ordersMap.has(row.order_id)) {

            ordersMap.set(row.order_id, {
              id: row.order_id,
              price: row.price,
              payed: row.payed,
              completed: row.completed,
              order_placed_date: new Date(row.order_placed_date).toISOString(),
              order_date: new Date(row.order_date).toISOString(),
              order_handeled_date: row.order_handeled_date ? new Date(row.order_handeled_date).toISOString() : null,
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
              employees_handeled_order: row.handled_employee_id ? {
                people_id: row.handled_employee_id,
                is_admin: row.handled_employee_is_admin,
                image: row.handled_employee_image,
                active: row.handled_employee_active,
                difficulty: row.handled_employee_difficulty
              } : null,
              products: []
            });
          }
          // Voeg product toe aan de bestaande order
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
          throw new Error('no orders to fetch');
        }
        throw new Error('Failed to fetch orders');
      }
    },
    getOrdersByDate: async (_parent: unknown, args: { date: string; }) => {
      const { date } = args;
      try {
        const result = await query(`
    SELECT 
      o.id AS order_id,
      o.price,
      o.payed,
      o.completed,
      o.order_placed_date,
      o.order_date,
      o.order_handeled_date,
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
      COALESCE(ohp.amount, 0) AS amount      

    FROM "Bakerij"."orders" o
    LEFT JOIN "Bakerij"."people" p ON o.people_id = p.id
    LEFT JOIN "Bakerij"."employees" ec ON o.employees_created_order_id = ec.people_id
    LEFT JOIN "Bakerij"."employees" eh ON o.employees_handeled_order_id = eh.people_id
    LEFT JOIN "Bakerij"."sites" s ON o.sites_id = s.id
    LEFT JOIN "Bakerij"."orders_has_products" ohp ON ohp.orders_id = o.id
    LEFT JOIN "Bakerij"."products" po ON ohp.products_id = po.id
    WHERE order_date = $1
    ORDER BY o.id`, [date]
  );
        if (result.rows.length === 0) {
          throw new Error('NO_ORDERS');
        }
        // Groepeer de resultaten op basis van order_id
        const ordersMap = new Map();
        for (const row of result.rows) {
          if (!ordersMap.has(row.order_id)) {

            ordersMap.set(row.order_id, {
              id: row.order_id,
              price: row.price,
              payed: row.payed,
              completed: row.completed,
              order_placed_date: new Date(row.order_placed_date).toISOString(),
              order_date: new Date(row.order_date).toISOString(),
              order_handeled_date: row.order_handeled_date ? new Date(row.order_handeled_date).toISOString() : null,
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
              employees_handeled_order: row.handled_employee_id ? {
                people_id: row.handled_employee_id,
                is_admin: row.handled_employee_is_admin,
                image: row.handled_employee_image,
                active: row.handled_employee_active,
                difficulty: row.handled_employee_difficulty
              } : null,
              products: []
            });
          }
          // Voeg product toe aan de bestaande order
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
          throw new Error('no orders to fetch');
        }
        throw new Error('Failed to fetch orders');
      }
    },
    getOrder: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args;
      try {
        const result = await query(`
    SELECT 
      o.id AS order_id,
      o.price,
      o.payed,
      o.completed,
      o.order_placed_date,
      o.order_date,
      o.order_handeled_date,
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
      COALESCE(ohp.amount, 0) AS amount      

    FROM "Bakerij"."orders" o
    LEFT JOIN "Bakerij"."people" p ON o.people_id = p.id
    LEFT JOIN "Bakerij"."employees" ec ON o.employees_created_order_id = ec.people_id
    LEFT JOIN "Bakerij"."employees" eh ON o.employees_handeled_order_id = eh.people_id
    LEFT JOIN "Bakerij"."sites" s ON o.sites_id = s.id
    LEFT JOIN "Bakerij"."orders_has_products" ohp ON ohp.orders_id = o.id
    LEFT JOIN "Bakerij"."products" po ON ohp.products_id = po.id
    WHERE o.id = $1
    `, [id.toString()]
  );
        if (result.rows.length === 0) {
          throw new Error('NO_ORDER');
        }
        // Groepeer de resultaten op basis van order_id
        const ordersMap = new Map();
        for (const row of result.rows) {
          if (!ordersMap.has(row.order_id)) {

            ordersMap.set(row.order_id, {
              id: row.order_id,
              price: row.price,
              payed: row.payed,
              completed: row.completed,
              order_placed_date: new Date(row.order_placed_date).toISOString(),
              order_date: new Date(row.order_date).toISOString(),
              order_handeled_date: row.order_handeled_date ? new Date(row.order_handeled_date).toISOString() : null,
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
              employees_handeled_order: row.handled_employee_id ? {
                people_id: row.handled_employee_id,
                is_admin: row.handled_employee_is_admin,
                image: row.handled_employee_image,
                active: row.handled_employee_active,
                difficulty: row.handled_employee_difficulty
              } : null,
              products: []
            });
          }
          // Voeg product toe aan de bestaande order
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
        return Array.from(ordersMap.values()).at(0);
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_ORDER') {
          throw new Error('no order to fetch');
        }
        throw new Error('Failed to fetch order');
      }
    },
  },
};