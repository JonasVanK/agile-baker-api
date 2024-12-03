import { personAccess } from '../../services/dependencyInjectionService';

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
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch people, unexpected error occurred');
      }
    },
  }
};