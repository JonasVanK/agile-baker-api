import { query } from '../../database/db';
import { AuthenticatedRequest } from '../../types';
import AppDataSource from '../../ormconfig';
import { sites } from '../../entities/sitesEntity'
import { default_orders } from '../../entities/defaultOrdersEntity';
export const siteResolvers = {
  Query: {
    getSites: async () => {
      try {
        const result = await query('SELECT * FROM "Bakerij"."sites"');
        if (result.rows.length === 0) {
          throw new Error('NO_SITES');
        }
        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_SITES') {
          throw new Error('no sites to fetch');
        }
        throw new Error('Failed to fetch sites');
      }
    },
    getSite: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (id < 1) {
          throw new Error('INVALID_ID');
        }
        const result = await query('SELECT * FROM "Bakerij"."sites" WHERE id = $1', [id.toString()]);
        if (result.rows.length === 0) {
          throw new Error('NO_SITES');
        }
        return result.rows[0];
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_SITES') {
          throw new Error('no site to fetch');
        }
        if (err instanceof Error && err.message === 'INVALID_ID') {
          throw new Error(`${id} is an invalid id`);
        }
        throw new Error('Failed to fetch site');
      }
    },
  },
  Mutation: {
    createSite: async (_: unknown, { site }: { site: { name: string; } }, context: { raw: AuthenticatedRequest }) => {
      try {
        if (context.raw && context.raw.user) {
          const user = context.raw.user;
          if (!user.isAdmin)
            throw new Error('NO_ADMIN')
        }
        const siteRepository = AppDataSource.getRepository(sites);
        const existingSite = await siteRepository.findOneBy({ name: site.name });
        if (existingSite)
          throw new Error('DUBBLE');
        const newSite = siteRepository.create({
          name: site.name
        });
        return siteRepository.save(newSite);
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_ADMIN')
          throw new Error('Failed to create site, you need to be admin or higher');
        else if (err instanceof Error && err.message === 'DUBBLE') {
          throw new Error('Failed to create site, site already exists');
        }
      }
    },
    deleteSite: async (_: unknown, { id }: { id: number }, context: { raw: AuthenticatedRequest }) => {
      try {
        if (context.raw && context.raw.user) {
          const user = context.raw.user;
          if (!user.isAdmin)
            throw new Error('NO_ADMIN');
        }

        const entityManager = AppDataSource.manager;
        const siteRepository = AppDataSource.getRepository(sites);
        const default_ordersRepository = AppDataSource.getRepository(default_orders);

        return await entityManager.transaction(async (transactionalEntityManager) => {
          const site = await siteRepository.findOneBy({ id: id });
          if (!site)
            throw new Error('NOT_FOUND');
          // Verwijder gerelateerde default_orders_has_products
          const defaultOrders = await default_ordersRepository.find({
            where: {
              site: { id }
            }
          })
          for (const defaultOrder of defaultOrders) {
            await transactionalEntityManager.delete("default_orders_has_products", { default_orders_id: defaultOrder.id });
          }

          // Verwijder default_orders
          await transactionalEntityManager.delete(default_orders, { site: { id } });

          // Zet site_id op NULL in orders
          await transactionalEntityManager.update("orders", { site: { id } }, { site: null });

          // Verwijder de site
          await transactionalEntityManager.delete(sites, id);

          // Retourneer de verwijderde site
          return site;
        });
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_ADMIN') {
          throw new Error('Failed to delete site, you need to be admin or higher');
        } else if (err instanceof Error && err.message === 'NOT_FOUND') {
          throw new Error('Failed to delete site, site not found');
        } else {
          throw new Error('Failed to delete site, unexpected error occurred');
        }
      }
    },
  }
}