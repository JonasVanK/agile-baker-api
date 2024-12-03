import { AuthenticatedRequest, ID, SiteInput } from '../../types';
import { CheckNumericField, UserIsAdmin } from '../../utils/validator'
import { siteAccess } from '../../services/dependencyInjectionService';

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

        return await siteAccess.deleteSite(id);

      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to delete site, unexpected error occurred');
      }
    },
  }
}