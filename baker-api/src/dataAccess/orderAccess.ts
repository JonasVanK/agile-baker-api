import { Repository } from "typeorm";
import { orders } from "../entities/ordersEntity";
import { Order } from "../types";
import { OrderAccessInterface } from "./interfaces";
import { OrderMapperInterface } from "../services/mappers/interfaces";
export class OrderAccessImplementation implements OrderAccessInterface {
  private orderRepository: Repository<orders>;
  private mapper: OrderMapperInterface;
  constructor(
    mapper: OrderMapperInterface,
    orderRepository: Repository<orders>
  ) {
    this.orderRepository = orderRepository;
    this.mapper = mapper;
  }
  updateSiteOfOrderToNull = async(site_id: number): Promise<void> => {
    const orders = await this.orderBySite(site_id);
    for(const order in orders){
      this.orderRepository.update(order, {site:undefined})
    }
  }
  orderBySite= async(id:number):Promise<Order[] | undefined> =>{
    const result = await this.orderRepository.find({
      where:{site: {id}},
      relations: [
        "person",
        "created_by_employee",
        "created_by_employee.person",
        "handled_by_employee",
        "handled_by_employee.person",
        "site",
        "orderHasProducts",
        "orderHasProducts.product",
      ],
    });
    if (result.length === 0) {
      throw new Error('Failed to fetch orders, no orders to fetch');
    }
    return this.mapper.ordersMapper(result)
  }

  orders = async(): Promise<Order[] | undefined> => {
    const result = await this.orderRepository.find({
        relations: [
          "person",
          "created_by_employee",
          "created_by_employee.person",
          "handled_by_employee",
          "handled_by_employee.person",
          "site",
          "orderHasProducts",
          "orderHasProducts.product",
        ],
      });
      if (result.length === 0) {
        throw new Error('Failed to fetch orders, no orders to fetch');
      }
      return this.mapper.ordersMapper(result)
  }
  ordersByDate = async(date: string): Promise<Order[] | undefined> => {
    const order_date = new Date(date)
    const result = await this.orderRepository.find({
        where: { order_date },
        relations: [
          "person",
          "created_by_employee",
          "created_by_employee.person",
          "handled_by_employee",
          "handled_by_employee.person",
          "site",
          "orderHasProducts",
          "orderHasProducts.product",
        ],
      });
      if (result.length === 0) {
        throw new Error('Failed to fetch orders, no orders to fetch');
      }
      return this.mapper.ordersMapper(result)
  }
  orderById = async(id: number): Promise<Order | undefined> => {
    const result = await this.orderRepository.findOne({
        where: { id },
        relations: [
          "person",
          "created_by_employee",
          "created_by_employee.person",
          "handled_by_employee",
          "handled_by_employee.person",
          "site",
          "orderHasProducts",
          "orderHasProducts.product",
        ],
      });

      if (!result) {
        throw new Error(`Failed to fetch order, no order with id ${id} exists`);
      }
      return this.mapper.orderMapper(result)
  }
}
