import { query } from '../../database/db';
import { AuthenticatedRequest } from '../../types';
import AppDataSource from '../../ormconfig';
import { sites } from '../../entities/siteEntity'
import { orders } from '../../entities/orderEntity';
import { default_orders } from '../../entities/defaultOrderEntity';
import { default_order_has_product } from '../../entities/defaultOrderHasProductEntity';
import { In } from 'typeorm';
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
      const queryRunner = AppDataSource.createQueryRunner();

      try {
        // Check if user is admin
        if (context.raw && context.raw.user && !context.raw.user.isAdmin) {
          throw new Error('NO_ADMIN');
        }

        const siteRepository = AppDataSource.getRepository(sites);

        // Start a transaction
        await queryRunner.startTransaction();

        // Find the site by ID
        const siteToDelete = await siteRepository.findOneBy({ id });

        if (!siteToDelete) {
          throw new Error('SITE_NOT_FOUND');
        }

        // Update all orders related to the site, set siteId to 0
        await queryRunner.manager.update(orders, { site: id }, { site: null });


        const defaultOrders = await queryRunner.manager.find(default_orders, {
          where: { site: { id: id } },
        });

        if (defaultOrders.length > 0) {
          const defaultOrderIds = defaultOrders.map((order) => order.id);

          // Delete associated default_order_has_product entries
          await queryRunner.manager.delete(default_order_has_product, {
            defaultOrder: In(defaultOrderIds),
          });
          
          // Delete the default orders
          await queryRunner.manager.delete(default_orders, { site: { id: id } });
        }
          // Remove the site itself
          await queryRunner.manager.remove(sites, siteToDelete);
          // Commit the transaction
          await queryRunner.commitTransaction();

          return siteToDelete;
        } catch (err) {
          // Rollback the transaction in case of an error
          await queryRunner.rollbackTransaction();

          if (err instanceof Error && err.message === 'NO_ADMIN') {
            throw new Error('Failed to delete site, you need to be admin or higher');
          }
          if (err instanceof Error && err.message === 'SITE_NOT_FOUND') {
            throw new Error('Failed to delete site, site not found');
          }
          console.log(err)
          throw new Error('An unexpected error occurred');
        } finally {
          // Release the query runner
          await queryRunner.release();
        }
      },
    }
  }