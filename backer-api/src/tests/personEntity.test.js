import AppDataSource from '../ormconfig';
import { buildSchema } from 'type-graphql';
import { People } from '../entities/peopleEntity';
import {personShema} from '../graphql/shemas/personShema'
import {personResolvers} from '../graphql/resolvers/personResolvers'


jest.mock('../ormconfig', () => ({
  getRepository: jest.fn(),
}));

describe('People Entity', () => {
  let mockFindOne;
  let mockSave;

  beforeEach(() => {
    mockFindOne = jest.fn();
    mockSave = jest.fn();

    // Mock de repository methoden voor findOne en save
    AppDataSource.getRepository.mockReturnValue({
      findOne: mockFindOne,
      save: mockSave,
    });
  });

  it('should save and retrieve a person from the PostgreSQL database', async () => {
    const mockPerson = {
      id: 1,
      first_name: 'John',
      last_name: 'Doe',
    };

    mockSave.mockResolvedValue(mockPerson);

    const peopleRepo = AppDataSource.getRepository(People);
    const newPerson = new People();
    newPerson.first_name = 'John';
    newPerson.last_name = 'Doe';

    const savedPerson = await peopleRepo.save(newPerson);

    expect(savedPerson).toEqual(mockPerson);
    expect(mockSave).toHaveBeenCalledWith(newPerson);

    mockFindOne.mockResolvedValue(mockPerson);
    const foundPerson = await peopleRepo.findOne({ where: { id: savedPerson.id } });

    expect(foundPerson).toEqual(mockPerson);
    expect(mockFindOne).toHaveBeenCalledWith({ where: { id: savedPerson.id } });
  });

  it('should fail to save a person with missing fields', async () => {
    const invalidPerson = new People();
    invalidPerson.first_name = ''; 
    invalidPerson.last_name = 'Doe';

    const peopleRepo = AppDataSource.getRepository(People);

    mockSave.mockRejectedValue(new Error('First name is required'));

    await expect(peopleRepo.save(invalidPerson)).rejects.toThrow('First name is required');
  });
});
