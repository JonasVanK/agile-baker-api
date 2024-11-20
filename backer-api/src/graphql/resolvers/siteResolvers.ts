import { query } from '../../database/db';
import { AuthenticatedRequest } from '../../types';
import AppDataSource from '../../ormconfig';
import { sites } from '../../entities/siteEntity'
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
        const existingSite = await siteRepository.findOneBy({ name: site.name })
        console.log(existingSite)
        if (existingSite !== null)
          throw new Error('DUBBLE');
        const newSite = siteRepository.create({
          name: site.name
        });
        return siteRepository.save(newSite);
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_ADMIN')
          throw new Error('Failed to create site, you need to be admin or higher');
        else if (err instanceof Error && err.message === 'DUBBLE')
          throw new Error('Failed to create site, site already exists');

      }
    },
  }
}