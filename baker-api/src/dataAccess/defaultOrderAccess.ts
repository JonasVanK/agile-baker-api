import { Repository } from "typeorm";
import { default_orders } from "../entities/defaultOrdersEntity";
import { DefaultOrder, DefaultOrderInput, DefaultOrderUpdate, Site, WeekDay } from "../types";
import { DefaultOrderAccessInterface } from "./interfaces";
import { DefaultOrderMapperInterface } from "../services/mappers/interfaces";
import {
  defaultOrderHasProductsAccess,
  siteAccess,
} from "../services/dependencyInjectionService";
export class DefaultOrderAccessImplementation implements DefaultOrderAccessInterface {
  private defaultOrderRepository: Repository<default_orders>;
  private mapper: DefaultOrderMapperInterface;
  constructor(mapper: DefaultOrderMapperInterface, defaultOrderRepository: Repository<default_orders>) {
    this.defaultOrderRepository = defaultOrderRepository
    this.mapper = mapper
  }

  defaultOrdersByProduct = async (
    productId: number
  ): Promise<DefaultOrder[] | undefined> => {
    const result = await this.defaultOrderRepository.find({
      where: { site: { id: productId } },
      relations: [
        "product",
        "defaultOrderProducts",
        "defaultOrderProducts.site",
      ],
    });
    return this.mapper.defaultOrdersMapper(result);
  };

  updateDefaultOrder = async (
    defaultOrder: DefaultOrderUpdate
  ): Promise<DefaultOrder | undefined> => {
    const existingDefault = await this.defaultOrderExists(defaultOrder.id);
    await defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct(existingDefault.id);
    for(let x = 0; x < defaultOrder.products.length; x++){
      await defaultOrderHasProductsAccess.createOrderHasProduct({
        defaultOrderId: existingDefault.id,
        productId: defaultOrder.products[x].id,
        amount: defaultOrder.products[x].amount,
      });
    }
     
    return await this.defaultOrderById(defaultOrder.id);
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
  idExists = async (id: number): Promise<Site> => {
    const result = await siteAccess.siteById(id);
    if (!result) {
      throw new Error(
        `Failed to create default order, no site with id ${id} exists`
      );
    }
    return result;
  };  
  defaultOrderForWeekdayExists = async (id: number, weekDay: WeekDay) => {
    const result = await this.defaultOrderRepository.find({
      where: { day_of_week: weekDay, site: { id: id } },
      relations: ["site"],
    });
    if (result && result.length > 0) {
      throw new Error(`Failed to create default order, default order for ${WeekDay[weekDay]} already exists`);
    }
  };
  defaultOrderExists = async (id: number): Promise<DefaultOrder> => {
    const result = await this.defaultOrderById(id)
    if (!result) {
      throw new Error(
        `Failed to update default order, no default order with id ${id} exists`
      );
    }
    return result;
  }
  createDefaultOrder = async (
    defaultOrder: DefaultOrderInput
  ): Promise<DefaultOrder | undefined> => {
    const site = await this.idExists(defaultOrder.site_id);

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
    for(let x = 0; x < defaultOrder.products.length; x++){
      await defaultOrderHasProductsAccess.createOrderHasProduct({
        defaultOrderId: savedDefaultOrder.id,
        productId: defaultOrder.products[x].id,
        amount: defaultOrder.products[x].amount,
      });
    }
    return await this.defaultOrderById(savedDefaultOrder.id);
  };
}
