import AppDataSource from '../ormconfig';
import { employeeResolvers } from '../graphql/resolvers/employeeResolvers';

jest.mock('../ormconfig', () => ({
    getRepository: jest.fn(),
}));
jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('createEmployee Mutation', () => {
    let mockPersonRepository;
    let mockEmployeeRepository;
    let mockContext;

    beforeEach(() => {
        // Mock repositories
        mockPersonRepository = {
            findOneBy: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
        };

        mockEmployeeRepository = {
            findOneBy: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
        };

        // Mock AppDataSource.getRepository for each repository
        AppDataSource.getRepository.mockImplementation((entity) => {
            if (entity.name === 'people') return mockPersonRepository;
            if (entity.name === 'employees') return mockEmployeeRepository;
        });

        // Mock context
        mockContext = {
            raw: {
                user: {
                    isAdmin: true, // Default to an admin user
                },
            },
        };
    });

    it('should create an employee successfully for a new person', async () => {
        // Mock no existing person and create a new one
        mockPersonRepository.findOneBy.mockResolvedValue(null);
        mockPersonRepository.create.mockReturnValue({
            id: 1,
            first_name: 'john',
            last_name: 'doe',
        });
        mockPersonRepository.save.mockResolvedValue({
            id: 1,
            first_name: 'john',
            last_name: 'doe',
        });

        mockEmployeeRepository.create.mockReturnValue({
            id: 1,
            people_id: 1,
            is_admin: true,
            image: 'test-image.jpg',
            active: true,
            difficulty: false,
            person: {
                id: 1,
                first_name: 'john',
                last_name: 'doe',
            },
        });
        mockEmployeeRepository.save.mockResolvedValue({
            id: 1,
            people_id: 1,
            is_admin: true,
            image: 'test-image.jpg',
            active: true,
            difficulty: false,
            person: {
                id: 1,
                first_name: 'john',
                last_name: 'doe',
            },
        });

        const result = await employeeResolvers.Mutation.createEmployee(
            undefined,
            {
                employee: {
                    first_name: 'John',
                    last_name: 'Doe',
                    password: 'Password123',
                    is_admin: true,
                    image: 'test-image.jpg',
                    active: true,
                    difficulty: false,
                },
            },
            mockContext
        );

        expect(mockPersonRepository.create).toHaveBeenCalledWith({
            first_name: 'john',
            last_name: 'doe',
        });
        expect(mockPersonRepository.save).toHaveBeenCalled();
        expect(mockEmployeeRepository.create).toHaveBeenCalledWith({
            password: expect.any(String), // Password should be hashed
            is_admin: true,
            image: 'test-image.jpg',
            active: true,
            difficulty: false,
            person: expect.objectContaining({ id: 1 }),
        });
        expect(mockEmployeeRepository.save).toHaveBeenCalled();
        expect(result).toEqual({
            id: 1,
            first_name: 'john',
            last_name: 'doe',
            is_admin: true,
            image: 'test-image.jpg',
            active: true,
            difficulty: false,
        });
    });

    it('should throw an error if the user is not admin', async () => {
        mockContext.raw.user.isAdmin = false;

        await expect(
            employeeResolvers.Mutation.createEmployee(
                undefined,
                {
                    employee: {
                        first_name: 'John',
                        last_name: 'Doe',
                        password: 'Password123',
                        is_admin: true,
                        image: 'test-image.jpg',
                        active: true,
                        difficulty: false,
                    },
                },
                mockContext
            )
        ).rejects.toThrow('Failed to create employee, admin permission required');
    });

    it('should throw an error if user is not authenticated', async () => {
        // Verwijder de gebruiker uit de context
        mockContext.raw.user = null;

        // Probeer een werknemer aan te maken zonder ingelogde gebruiker
        await expect(
            employeeResolvers.Mutation.createEmployee(
                undefined,
                {
                    employee: {
                        first_name: 'John',
                        last_name: 'Doe',
                        password: 'Password123',
                        is_admin: true,
                        image: 'test-image.jpg',
                        active: true,
                        difficulty: false,
                    },
                },
                mockContext
            )
        ).rejects.toThrow('Failed to create employee, user is not authenticated');
    });

    it('should throw an error for a person who is already an employee', async () => {
        mockPersonRepository.findOneBy.mockResolvedValue({
            id: 1,
            first_name: 'john',
            last_name: 'doe',
        });

        mockEmployeeRepository.findOneBy.mockResolvedValue({
            id: 1,
            people_id: 1,
        });

        await expect(
            employeeResolvers.Mutation.createEmployee(
                undefined,
                {
                    employee: {
                        first_name: 'John',
                        last_name: 'Doe',
                        password: 'Password123',
                        is_admin: true,
                        image: 'test-image.jpg',
                        active: true,
                        difficulty: false,
                    },
                },
                mockContext
            )
        ).rejects.toThrow('Failed to create employee, person already employee');
    });

    it('should throw an error for missing required fields', async () => {
        await expect(
            employeeResolvers.Mutation.createEmployee(
                undefined,
                {
                    employee: {
                        first_name: 'John',
                        last_name: '',
                        password: 'Password123',
                        is_admin: true,
                        image: 'test-image.jpg',
                        active: true,
                        difficulty: false,
                    },
                },
                mockContext
            )
        ).rejects.toThrow('Failed to create employee, missing required fields');
    });

    it('should create a new employee for an existing person successfully', async () => {
        const existingPerson = { id: 1, first_name: 'john', last_name: 'doe' };

        // Mock persoon en werknemer repositories
        mockPersonRepository.findOneBy.mockResolvedValue(existingPerson);
        mockEmployeeRepository.findOneBy.mockResolvedValue(null);

        // Mock hashPassword

        mockEmployeeRepository.create.mockReturnValue({
            password: 'hashedpassword',
            is_admin: true,
            image: 'test-image.jpg',
            active: true,
            difficulty: false,
            person: existingPerson,
        });

        mockEmployeeRepository.save.mockResolvedValue({
            password: 'hashedpassword',
            is_admin: true,
            image: 'test-image.jpg',
            active: true,
            difficulty: false,
            person: existingPerson,
        });

        await employeeResolvers.Mutation.createEmployee(
            undefined,
            {
                employee: {
                    first_name: 'John',
                    last_name: 'Doe',
                    password: 'Password123',
                    is_admin: true,
                    image: 'test-image.jpg',
                    active: true,
                    difficulty: false,
                },
            },
            mockContext
        );

        expect(mockEmployeeRepository.create).toHaveBeenCalledWith({
            password: 'd167c21c0911e12ca99d362c5b95a57af5eccffd418d4c0ba2eca7af9610356b',
            is_admin: true,
            image: 'test-image.jpg',
            active: true,
            difficulty: false,
            person: existingPerson,
        });
        expect(mockEmployeeRepository.save).toHaveBeenCalled();
    });

    it('should throw an error for unexpected exceptions', async () => {
        // Forceer een onverwachte fout door een functie te mocken
        mockEmployeeRepository.save.mockImplementation(() => {
            throw new Error('Database connection failed');
        });

        await expect(
            employeeResolvers.Mutation.createEmployee(
                undefined,
                {
                    employee: {
                        first_name: 'John',
                        last_name: 'Doe',
                        password: 'Password123',
                        is_admin: true,
                        image: 'test-image.jpg',
                        active: true,
                        difficulty: false,
                    },
                },
                mockContext
            )
        ).rejects.toThrow('Failed to create employee, unexpected error occurred');
    });
});
