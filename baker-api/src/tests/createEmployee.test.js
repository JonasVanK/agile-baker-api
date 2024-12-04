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

});
