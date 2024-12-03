import { employees } from "../entities/employeesEntity"
import AppDataSource from "../ormconfig"

export const GetOneEmployee = async (firstName: string, lastName: string): Promise<employees | null> => {
    const userRepo = AppDataSource.getRepository(employees)
    return await userRepo.findOne({ where: { person: { first_name: firstName, last_name: lastName } }, relations: ['person'] })
}