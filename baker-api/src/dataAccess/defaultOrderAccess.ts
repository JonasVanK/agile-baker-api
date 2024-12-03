import { default_orders } from '../entities/defaultOrdersEntity';
import AppDataSource from '../ormconfig';
import { DefaultOrderMapper, DefaultOrdersMapper } from "../services/mappers/defaultOrderMapper"
import { DefaultOrder, WeekDay } from '../types';

export const DefaultOrdersBySite = async (siteId: number): Promise<DefaultOrder[] | undefined> => {
    const defaultOrdersRepo = AppDataSource.getRepository(default_orders)
    const result = await defaultOrdersRepo.find({where: {site:{id:siteId}}, relations: ['site', 'defaultOrderProducts', 'defaultOrderProducts.product'] })
    return DefaultOrdersMapper(result)
}
export const DefaultOrdersByDayOfWeek = async (weekDay: WeekDay): Promise<DefaultOrder[] | undefined> => {
    const numericValue = WeekDay[weekDay as unknown as keyof typeof WeekDay];
    const defaultOrdersRepo = AppDataSource.getRepository(default_orders)
    const result = await defaultOrdersRepo.find({where: {day_of_week: numericValue}, relations: ['site', 'defaultOrderProducts', 'defaultOrderProducts.product'] })
    return DefaultOrdersMapper(result)
}
export const DefaultOrderById = async (id: number): Promise<DefaultOrder | undefined> => {
    const defaultOrdersRepo = AppDataSource.getRepository(default_orders)
    const result = await defaultOrdersRepo.findOne({where: {id}, relations: ['site', 'defaultOrderProducts', 'defaultOrderProducts.product'] })
    if (result) {
        return DefaultOrderMapper(result)
    }
    return undefined
}