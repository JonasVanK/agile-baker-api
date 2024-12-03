import { people } from '../../entities/peopleEntity';
import AppDataSource from '../../ormconfig';

export const personResolvers = {
  Query:{
    getPeople: async () => {
      try {
        const personRepository = AppDataSource.getRepository(people)
        const result = await personRepository.find()

        if (result.length === 0) {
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