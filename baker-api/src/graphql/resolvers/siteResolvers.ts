import { AuthenticatedRequest, ID, SiteInput } from '../../types';
import AppDataSource from '../../ormconfig';
import { sites } from '../../entities/sitesEntity'
import { default_orders } from '../../entities/defaultOrdersEntity';
import { CheckNumericField, UserIsAdmin } from '../../utils/validator'

export const siteResolvers = {
  Query: {
    getSites: async () => {
      try {
        const siteRepository = AppDataSource.getRepository(sites)
        const result = await siteRepository.find()

        if (result.length === 0) {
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
        if (CheckNumericField(id,false,false, false).length > 0) {
          throw new Error(`Failed to fetch site, ${id} is an invalid id`);
        }

        const siteRepository = AppDataSource.getRepository(sites)
        const result = await siteRepository.findOne({where:{id}})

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
        } catch(err){
          if (err instanceof Error) {
            throw new Error(
              `Failed to create site, ${err.message}`
            );
          }
        }
        

        const siteRepository = AppDataSource.getRepository(sites);
        const existingSite = await siteRepository.findOneBy({ name: site.name });

        if (existingSite) {
          throw new Error('Failed to create site, site already exists');
        }

        const newSite = siteRepository.create({
          name: site.name
        });

        return siteRepository.save(newSite);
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
        } catch(err){
          if (err instanceof Error) {
            throw new Error(
              `Failed to delete site, ${err.message}`
            );
          }
        }

        const entityManager = AppDataSource.manager;
        const siteRepository = AppDataSource.getRepository(sites);
        const defaultOrdersRepository = AppDataSource.getRepository(default_orders);

        return await entityManager.transaction(async (transactionalEntityManager) => {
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
            await transactionalEntityManager.delete("default_orders_has_products", { default_orders_id: defaultOrder.id });
          }

          await transactionalEntityManager.delete(default_orders, { site: { id } });

          await transactionalEntityManager.update("orders", { site: { id } }, { site: null });

          await transactionalEntityManager.delete(sites, id);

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