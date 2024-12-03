import { AuthenticatedRequest, ID, SiteInput } from '../../types';
import AppDataSource from '../../ormconfig';
import { sites } from '../../entities/sitesEntity'
import { default_orders } from '../../entities/defaultOrdersEntity';
import { CheckNumericField, UserIsAdmin } from '../../utils/validator'
import { siteAccess } from '../../services/dependencyInjectionService';
import { orders } from '../../entities/ordersEntity';

export const siteResolvers = {
  Query: {
    getSites: async () => {
      try {

        const result = await siteAccess.sites()

        if (!result || result.length === 0) {
          throw new Error('Failed to fetch sites, no sites to fetch');
        }

        return result;
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch sites, unexpected error occurred');
      }
    },
    getSite: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(`Failed to fetch site, ${id} is an invalid id`);
        }

        const result = await siteAccess.siteById(id)


        if (!result) {
          throw new Error('Failed to fetch site, no site to fetch');
        }

        return result;
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch site, unexpected error occurred');
      }
    },
  },
  Mutation: {
    createSite: async (_: unknown, { site }: { site: SiteInput }, context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;

        try {
          UserIsAdmin(user)
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(
              `Failed to create site, ${err.message}`
            );
          }
        }

        return siteAccess.createSite(site)
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to create site, unexpected error occurred');
      }
    },
    deleteSite: async (_: unknown, { id }: ID, context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;

        try {
          UserIsAdmin(user)
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(
              `Failed to delete site, ${err.message}`
            );
          }
        }

        const entityManager = AppDataSource.manager;
        const siteRepository = AppDataSource.getRepository(sites);
        const defaultOrdersRepository = AppDataSource.getRepository(default_orders);
        const orderRepository = AppDataSource.getRepository(orders);

        return await entityManager.transaction(async () => {
          const site = await siteRepository.findOneBy({ id: id });

          if (!site) {
            throw new Error('Failed to delete site, site not found');
          }

          const defaultOrders = await defaultOrdersRepository.find({
            where: {
              site: { id }
            }
          })

          for (const defaultOrder of defaultOrders) {
            await defaultOrdersRepository.delete(defaultOrder);
          }

          await orderRepository.update({ site: { id } }, { site: undefined });

          await siteRepository.delete(site);

          return site;
        });
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to delete site, unexpected error occurred');
      }
    },
  }
}