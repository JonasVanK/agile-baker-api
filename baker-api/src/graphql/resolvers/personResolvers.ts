import { personAccess } from '../../services/dependencyInjectionService';
import { databaseErrorResolver } from '../../utils/errorGenerator';

export const personResolvers = {
  Query:{
    getPeople: async () => {
      try {
        const result = await personAccess.people()

        if (!result || result.length === 0) {
          throw new Error('Failed to fetch people, no people to fetch');
        }

        return result;
      } catch (err) {
        databaseErrorResolver(err, 'Failed to fetch people, unexpected error occurred')
      }
    },
  }
};