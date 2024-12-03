import { Repository } from "typeorm";
import { default_orders } from "../entities/defaultOrdersEntity";
import { DefaultOrder, WeekDay } from "../types";
import { DefaultOrderAccessInterface } from "./interfaces";
import { DefaultOrderMapperInterface } from "../services/mappers/interfaces"
import { } from '../dataAccess/defaultOrdersHasProductsAccess'
import { defaultOrderHasProductsAccess } from "../services/dependencyInjectionService";
export class DefaultOrderAccessImplementation implements DefaultOrderAccessInterface {
  private repository: Repository<default_orders>;
  private mapper: DefaultOrderMapperInterface;
  constructor(mapper: DefaultOrderMapperInterface, repository: Repository<default_orders>) {
    this.repository = repository
    this.mapper = mapper
  }
  DefaultOrdersBySite = async (
    siteId: number
  ): Promise<DefaultOrder[] | undefined> => {
    const result = await this.repository.find({
      where: { site: { id: siteId } },
      relations: [
        "site",
        "defaultOrderProducts",
        "defaultOrderProducts.product",
      ],
    });
    return this.mapper.DefaultOrdersMapper(result);
  };
  DefaultOrdersByDayOfWeek = async (
    weekDay: WeekDay
  ): Promise<DefaultOrder[] | undefined> => {
    const numericValue = WeekDay[weekDay as unknown as keyof typeof WeekDay];
    const result = await this.repository.find({
      where: { day_of_week: numericValue },
      relations: [
        "site",
        "defaultOrderProducts",
        "defaultOrderProducts.product",
      ],
    });
    return this.mapper.DefaultOrdersMapper(result);
  };
  DefaultOrderById = async (id: number): Promise<DefaultOrder | undefined> => {
    const result = await this.repository.findOne({
      where: { id },
      relations: [
        "site",
        "defaultOrderProducts",
        "defaultOrderProducts.product",
      ],
    });
    if (result) {
      return this.mapper.DefaultOrderMapper(result);
    }
    return undefined;
  };
  deleteDefaultOrder = async (id: number): Promise<void> => {
    await defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct(id)
    await this.repository.delete(id);
  }
}

