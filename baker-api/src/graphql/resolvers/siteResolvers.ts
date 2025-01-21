import { AuthenticatedRequest, ID, SiteInput } from '../../types';
import { CheckNumericField, CheckStringField, UserIsAdmin } from '../../utils/validator'
import { siteAccess } from '../../services/dependencyInjectionService';
import { databaseErrorResolver } from '../../utils/errorGenerator';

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
        databaseErrorResolver(err, 'Failed to fetch sites, unexpected error occurred')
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
        databaseErrorResolver(err, 'Failed to fetch site, unexpected error occurred')
      }
    },
  },
  Mutation: {
    createSite: async (_: unknown, { site }: { site: SiteInput }, context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;

        try {
          UserIsAdmin(user)
          if (CheckStringField(site.name, 500, 2, false).length > 0) throw new Error("Name has to be at least 2 characters")
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(
              `Failed to create site, ${err.message}`
            );
          }
        }
        return siteAccess.createSite(site)
      } catch (err) {
        databaseErrorResolver(err, 'Failed to create site, unexpected error occurred')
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
        databaseErrorResolver(err, 'Failed to delete site, unexpected error occurred')
      }
    },
    updateSite: async (_: unknown, { id, name }: { id: number; name: string }, context: { raw: AuthenticatedRequest }) => {
      try {
          const user = context.raw.user;
          try {
              UserIsAdmin(user);
          } catch (err) {
              if (err instanceof Error) {
                  throw new Error(`Failed to update site, ${err.message}`);
              }
          }
  
          if (!name || name.trim().length === 0) {
              throw new Error(`Failed to update site, ${name} invalid site name`);
          }
  
          return await siteAccess.updateSite(id, name.trim());
      } catch (err) {
          databaseErrorResolver(err, 'Failed to update site, unexpected error occurred');
      }
  },  
  }
}