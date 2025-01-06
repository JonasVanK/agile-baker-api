import { Repository } from "typeorm";
import { default_orders } from "../entities/defaultOrdersEntity";
import { DefaultOrder, DefaultOrderInput, Site, WeekDay } from "../types";
import { DefaultOrderAccessInterface } from "./interfaces";
import { DefaultOrderMapperInterface } from "../services/mappers/interfaces";
import {
  defaultOrderHasProductsAccess,
  siteAccess,
} from "../services/dependencyInjectionService";
export class DefaultOrderAccessImplementation
  implements DefaultOrderAccessInterface
{
  private defaultOrderRepository: Repository<default_orders>;
  private mapper: DefaultOrderMapperInterface;
  constructor(
    mapper: DefaultOrderMapperInterface,
    defaultOrderRepository: Repository<default_orders>
  ) {
    this.defaultOrderRepository = defaultOrderRepository;
    this.mapper = mapper;
  }
  createDefaultOrder = async (
    defaultOrder: DefaultOrderInput
  ): Promise<DefaultOrder | undefined> => {
    const site = await this.idExists(defaultOrder.site_id);
    if (!site) {
      throw new Error(
        `Failed to create default order, no site with id ${defaultOrder.site_id} exists`
      );
    }
    await this.defaultOrderForWeekdayExists(
      defaultOrder.site_id,
      defaultOrder.day_of_week
    );
    const numericValue =
      WeekDay[defaultOrder.day_of_week as unknown as keyof typeof WeekDay];
    const newDefaultOrder = this.defaultOrderRepository.create({
      day_of_week: numericValue,
      site: site,
    });
    const savedDefaultOrder = await this.defaultOrderRepository.save(
      newDefaultOrder
    );
    await defaultOrder.products.forEach(async (e) => {
      await defaultOrderHasProductsAccess.createOrderHasProduct({
        defaultOrderId: savedDefaultOrder.id,
        productId: e.id,
        amount: e.amount,
      });
    });
    return await this.defaultOrderById(savedDefaultOrder.id);
  };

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
    const result = await this.defaultOrderRepository.find({
      where: { day_of_week: weekDay },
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
    await defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct(id);
    await this.defaultOrderRepository.delete(id);
  };
  idExists = async (id: number): Promise<Site | null> => {
    const result = await siteAccess.siteById(id);
    return result;
  };
  defaultOrderForWeekdayExists = async (id: number, weekDay: WeekDay) => {
    const result = await this.defaultOrderRepository.find({
      where: { day_of_week: weekDay, site: { id: id } },
      relations: ["site"],
    });
    console.log(weekDay)
    if (result && result.length > 0) {
      console.log("shit")
      throw new Error(`default order for ${WeekDay[weekDay]} already exists`);
    }
  };
}
