import { Repository } from "typeorm";
import { default_orders } from "../entities/defaultOrdersEntity";
import { DefaultOrder, WeekDay } from "../types";
import { DefaultOrderAccessInterface } from "./interfaces";
import { DefaultOrderMapperInterface } from "../services/mappers/interfaces"
import { } from '../dataAccess/defaultOrdersHasProductsAccess'
import { defaultOrderHasProductsAccess } from "../services/dependencyInjectionService";
export class DefaultOrderAccessImplementation implements DefaultOrderAccessInterface {
  private defaultOrderRepository: Repository<default_orders>;
  private mapper: DefaultOrderMapperInterface;
  constructor(mapper: DefaultOrderMapperInterface, defaultOrderRepository: Repository<default_orders>) {
    this.defaultOrderRepository = defaultOrderRepository
    this.mapper = mapper
  }
  defaultOrdersBySite = async (
    siteId: number
  ): Promise<DefaultOrder[] | undefined> => {
    const result = await this.defaultOrderRepository.find({
      where: { site: { id: siteId } },
      relations: [
        "site",
        "defaultOrderProducts",
        "defaultOrderProducts.product",
      ],
    });
    return this.mapper.defaultOrdersMapper(result);
  };
  defaultOrdersByDayOfWeek = async (
    weekDay: WeekDay
  ): Promise<DefaultOrder[] | undefined> => {
    const numericValue = WeekDay[weekDay as unknown as keyof typeof WeekDay];
    const result = await this.defaultOrderRepository.find({
      where: { day_of_week: numericValue },
      relations: [
        "site",
        "defaultOrderProducts",
        "defaultOrderProducts.product",
      ],
    });
    return this.mapper.defaultOrdersMapper(result);
  };
  defaultOrderById = async (id: number): Promise<DefaultOrder | undefined> => {
    const result = await this.defaultOrderRepository.findOne({
      where: { id },
      relations: [
        "site",
        "defaultOrderProducts",
        "defaultOrderProducts.product",
      ],
    });
    if (result) {
      return this.mapper.defaultOrderMapper(result);
    }
    return undefined;
  };
  deleteDefaultOrder = async (id: number): Promise<void> => {
    await defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct(id)
    await this.defaultOrderRepository.delete(id);
  }
}

