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

        AppDataSource.getRepository.mockImplementation((entity) => {
            if (entity.name === 'people') return mockPersonRepository;
            if (entity.name === 'employees') return mockEmployeeRepository;
        });

        mockContext = {
            raw: {
                user: {
                    is_admin: true,
                },
            },
        };
    });

    // it('should create an employee successfully for a new person', async () => {
    //     mockPersonRepository.findOneBy.mockResolvedValue(null);
    //     mockPersonRepository.create.mockReturnValue({
    //         id: 1,
    //         first_name: 'john',
    //         last_name: 'doe',
    //     });
    //     mockPersonRepository.save.mockResolvedValue({
    //         id: 1,
    //         first_name: 'john',
    //         last_name: 'doe',
    //     });

    //     mockEmployeeRepository.create.mockReturnValue({
    //         id: 1,
    //         people_id: 1,
    //         is_admin: true,
    //         image: 'test-image.jpg',
    //         active: true,
    //         difficulty: false,
    //         person: {
    //             id: 1,
    //             first_name: 'john',
    //             last_name: 'doe',
    //         },
    //     });
    //     mockEmployeeRepository.save.mockResolvedValue({
    //         id: 1,
    //         people_id: 1,
    //         is_admin: true,
    //         image: 'test-image.jpg',
    //         active: true,
    //         difficulty: false,
    //         person: {
    //             id: 1,
    //             first_name: 'john',
    //             last_name: 'doe',
    //         },
    //     });

    //     const result = await employeeResolvers.Mutation.createEmployee(
    //         undefined,
    //         {
    //             employee: {
    //                 first_name: 'John',
    //                 last_name: 'Doe',
    //                 password: 'Password123!',
    //                 is_admin: true,
    //                 image: 'test-image.jpg',
    //                 active: true,
    //                 difficulty: false,
    //             },
    //         },
    //         mockContext
    //     );

    //     expect(mockPersonRepository.create).toHaveBeenCalledWith({
    //         first_name: 'john',
    //         last_name: 'doe',
    //     });
    //     expect(mockPersonRepository.save).toHaveBeenCalled();
    //     expect(mockEmployeeRepository.create).toHaveBeenCalledWith({
    //         password: expect.any(String),
    //         is_admin: true,
    //         image: 'test-image.jpg',
    //         active: true,
    //         difficulty: false,
    //         person: expect.objectContaining({ id: 1 }),
    //     });
    //     expect(mockEmployeeRepository.save).toHaveBeenCalled();
    //     expect(result).toEqual({
    //         id: 1,
    //         first_name: 'john',
    //         last_name: 'doe',
    //         is_admin: true,
    //         image: 'test-image.jpg',
    //         active: true,
    //         difficulty: false,
    //     });
    // });

    it('should throw an authenticated error if the user is not admin', async () => {
        mockContext.raw.user.is_admin = false;

        await expect(
            employeeResolvers.Mutation.createEmployee(
                undefined,
                {
                    employee: {
                        first_name: 'John',
                        last_name: 'Doe',
                        password: 'Password123!',
                        is_admin: true,
                        image: 'test-image.jpg',
                        active: true,
                        difficulty: false,
                    },
                },
                mockContext
            )
        ).rejects.toThrow('Failed to create employee, admin permissions required');
    });

    it('should throw an authenticated error if user is not authenticated', async () => {
        mockContext.raw.user = null;

        await expect(
            employeeResolvers.Mutation.createEmployee(
                undefined,
                {
                    employee: {
                        first_name: 'John',
                        last_name: 'Doe',
                        password: 'Password123!',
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

    // it('should throw a failed to create error for a person who is already an employee', async () => {
    //     mockPersonRepository.findOneBy.mockResolvedValue({
    //         id: 1,
    //         first_name: 'john',
    //         last_name: 'doe',
    //     });

    //     mockEmployeeRepository.findOneBy.mockResolvedValue({
    //         id: 1,
    //         people_id: 1,
    //     });

    //     await expect(
    //         employeeResolvers.Mutation.createEmployee(
    //             undefined,
    //             {
    //                 employee: {
    //                     first_name: 'John',
    //                     last_name: 'Doe',
    //                     password: 'Password123!',
    //                     is_admin: true,
    //                     image: 'test-image.jpg',
    //                     active: true,
    //                     difficulty: false,
    //                 },
    //             },
    //             mockContext
    //         )
    //     ).rejects.toThrow('Failed to create employee, person already is an employee');
    // });

    it('should throw a failed to create error for missing required fields', async () => {
        await expect(
            employeeResolvers.Mutation.createEmployee(
                undefined,
                {
                    employee: {
                        first_name: 'John',
                        last_name: '',
                        password: 'Password123!',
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

    // it('should create a new employee for an existing person successfully', async () => {
    //     const existingPerson = { id: 1, first_name: 'john', last_name: 'doe' };

    //     mockPersonRepository.findOneBy.mockResolvedValue(existingPerson);
    //     mockEmployeeRepository.findOneBy.mockResolvedValue(null);

    //     mockEmployeeRepository.create.mockReturnValue({
    //         password: 'hashedpassword',
    //         is_admin: true,
    //         image: 'test-image.jpg',
    //         active: true,
    //         difficulty: false,
    //         person: existingPerson,
    //     });

    //     mockEmployeeRepository.save.mockResolvedValue({
    //         password: 'hashedpassword',
    //         is_admin: true,
    //         image: 'test-image.jpg',
    //         active: true,
    //         difficulty: false,
    //         person: existingPerson,
    //     });

    //     await employeeResolvers.Mutation.createEmployee(
    //         undefined,
    //         {
    //             employee: {
    //                 first_name: 'John',
    //                 last_name: 'Doe',
    //                 password: 'Password123!',
    //                 is_admin: true,
    //                 image: 'test-image.jpg',
    //                 active: true,
    //                 difficulty: false,
    //             },
    //         },
    //         mockContext
    //     );

    //     expect(mockEmployeeRepository.create).toHaveBeenCalledWith({
    //         password: '78af3a4cb349a83d97d2b50bc808982667b7f8ca529948e9b2edb63349ad228e',
    //         is_admin: true,
    //         image: 'test-image.jpg',
    //         active: true,
    //         difficulty: false,
    //         person: existingPerson,
    //     });
    //     expect(mockEmployeeRepository.save).toHaveBeenCalled();
    // });

    // it('should throw an unexpected error for unexpected exceptions', async () => {
    //     mockEmployeeRepository.create.mockRejectedValue(() => {
    //         throw new Error('Database connection failed');
    //     });
    //     mockPersonRepository.findOneBy.mockRejectedValue(() => {
    //         throw new Error('Database connection failed');
    //     })

    //     await expect(
    //         employeeResolvers.Mutation.createEmployee(
    //             undefined,
    //             {
    //                 employee: {
    //                     first_name: 'John',
    //                     last_name: 'Doe',
    //                     password: 'Password123!',
    //                     is_admin: true,
    //                     image: 'test-image.jpg',
    //                     active: true,
    //                     difficulty: false,
    //                 },
    //             },
    //             mockContext
    //         )
    //     ).rejects.toThrow('Failed to create employee, unexpected error occurred');
    // });
});
