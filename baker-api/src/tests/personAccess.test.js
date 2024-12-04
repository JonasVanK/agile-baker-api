import { PersonAccessImplementation } from "../dataAccess/personAccess";


describe('PersonAccessImplementation', () => {
  let personRepository;
  let personAccess;

  beforeEach(() => {
    personRepository = {
      create: jest.fn(),
      save: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
    };

    personAccess = new PersonAccessImplementation(personRepository);
  });

  describe('createPerson', () => {
    it('should create and save a person successfully', async () => {
      const mockPersonInput = {
        firstName: "John",
        lastName: "Doe",
      };

      const mockPerson = {
        id: 1,
        first_name: "John",
        last_name: "Doe",
      };

      personRepository.create.mockReturnValue(mockPerson);
      personRepository.save.mockResolvedValue(mockPerson);

      const result = await personAccess.createPerson(mockPersonInput);

      expect(result).toEqual(mockPerson);
      expect(personRepository.create).toHaveBeenCalledWith({
        first_name: "John",
        last_name: "Doe",
      });
      expect(personRepository.save).toHaveBeenCalledWith(mockPerson);
    });
  });

  describe('personByFirstLastName', () => {
    it('should return a person by first and last name', async () => {
      const mockPerson = {
        id: 1,
        first_name: "John",
        last_name: "Doe",
      };

      personRepository.findOne.mockResolvedValue(mockPerson);

      const result = await personAccess.personByFirstLastName("John", "Doe");

      expect(result).toEqual(mockPerson);
      expect(personRepository.findOne).toHaveBeenCalledWith({
        where: { first_name: "John", last_name: "Doe" },
      });
    });

    it('should return null if no person is found by first and last name', async () => {
      personRepository.findOne.mockResolvedValue(null);

      const result = await personAccess.personByFirstLastName("Non", "Existent");

      expect(result).toBeNull();
      expect(personRepository.findOne).toHaveBeenCalledWith({
        where: { first_name: "Non", last_name: "Existent" },
      });
    });
  });

  describe('people', () => {
    it('should fetch all people successfully', async () => {
      const mockPeople = [
        { id: 1, first_name: "John", last_name: "Doe" },
        { id: 2, first_name: "Jane", last_name: "Smith" },
      ];

      personRepository.find.mockResolvedValue(mockPeople);

      const result = await personAccess.people();

      expect(result).toEqual(mockPeople);
      expect(personRepository.find).toHaveBeenCalled();
    });

    it('should return undefined if no people are found', async () => {
      personRepository.find.mockResolvedValue([]);

      const result = await personAccess.people();

      expect(result).toEqual([]);
      expect(personRepository.find).toHaveBeenCalled();
    });
  });
});
