import { query } from '../../database/db';
import { AuthenticatedRequest } from '../../types';
import AppDataSource from '../../ormconfig';
import { sites } from '../../entities/sitesEntity'
import { default_orders } from '../../entities/defaultOrdersEntity';

export const siteResolvers = {
  Query: {
    getSites: async () => {
      try {
        const result = await query('SELECT * FROM "Baker"."sites"');

        if (result.rows.length === 0) {
          throw new Error('NO_SITES');
        }

        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_SITES') {
          throw new Error('Failed to fetch sites, no sites to fetch');
        }
        throw new Error('Failed to fetch sites, unexpected error occurred');
      }
    },
    getSite: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (id < 1) {
          throw new Error('INVALID_ID');
        }

        const result = await query('SELECT * FROM "Baker"."sites" WHERE id = $1', [id.toString()]);

        if (result.rows.length === 0) {
          throw new Error('NO_SITES');
        }

        return result.rows[0];
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'NO_SITES') {
            throw new Error('Failed to fetch site, no site to fetch');
          }
          if (err.message === 'INVALID_ID') {
            throw new Error(`Failed to fetch site, ${id} is an invalid id`);
          }
        }
        throw new Error('Failed to fetch site, unexpected error occurred');
      }
    },
  },
  Mutation: {
    createSite: async (_: unknown, { site }: { site: { name: string; } }, context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;

        if (!user) {
          throw new Error('NOT_AUTHENTICATED');
        }
        if (!user.is_admin) {
          throw new Error('NO_PERMISSION');
        }

        const siteRepository = AppDataSource.getRepository(sites);
        const existingSite = await siteRepository.findOneBy({ name: site.name });

        if (existingSite) {
          throw new Error('EXISTS');
        }

        const newSite = siteRepository.create({
          name: site.name
        });

        return siteRepository.save(newSite);
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'EXISTS') {
            throw new Error('Failed to create site, site already exists');
          }
          if (err.message === 'NOT_AUTHENTICATED') {
            throw new Error('Failed to create site, user is not authenticated');
          }
          if (err.message === 'NO_PERMISSION') {
            throw new Error('Failed to create site, admin permission required');
          }
        }
        throw new Error('Failed to create site, unexpected error occurred');
      }
    },
    deleteSite: async (_: unknown, { id }: { id: number }, context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;

        if (!user) {
          throw new Error('NOT_AUTHENTICATED');
        }
        if (!user.is_admin) {
          throw new Error('NO_PERMISSION');
        }

        const entityManager = AppDataSource.manager;
        const siteRepository = AppDataSource.getRepository(sites);
        const defaultOrdersRepository = AppDataSource.getRepository(default_orders);

        return await entityManager.transaction(async (transactionalEntityManager) => {
          const site = await siteRepository.findOneBy({ id: id });

          if (!site) {
            throw new Error('NOT_FOUND');
          }

          const defaultOrders = await defaultOrdersRepository.find({
            where: {
              site: { id }
            }
          })

          for (const defaultOrder of defaultOrders) {
            await transactionalEntityManager.delete("default_orders_has_products", { default_orders_id: defaultOrder.id });
          }

          await transactionalEntityManager.delete(default_orders, { site: { id } });

          await transactionalEntityManager.update("orders", { site: { id } }, { site: null });

          await transactionalEntityManager.delete(sites, id);

          return site;
        });
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'NOT_AUTHENTICATED') {
            throw new Error('Failed to delete product, user is not authenticated');
          }
          if (err.message === 'NO_PERMISSION') {
            throw new Error('Failed to delete product, admin permissions required');
          }
          if (err.message === 'NOT_FOUND') {
            throw new Error('Failed to delete site, site not found');
          }
        }
        throw new Error('Failed to delete site, unexpected error occurred');
      }
    },
  }
}