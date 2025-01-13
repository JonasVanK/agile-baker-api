import { EntityManager, Repository } from "typeorm";
import { orders } from "../entities/ordersEntity";
import { EmployeeReturnType, Order, OrderInput, People, Site, OrderCompletedUpdate, Employee, EmployeeInOrder } from "../types";
import { OrderAccessInterface } from "./interfaces";
import { OrderMapperInterface } from "../services/mappers/interfaces";
import {
  employeeAccess,
  orderHasProductAccess,
  personAccess,
  productAccess,
  siteAccess,
} from "../services/dependencyInjectionService";
import { OrderMapperImplementation } from "../services/mappers/orderMapper";
export class OrderAccessImplementation implements OrderAccessInterface {
  private orderRepository: Repository<orders>;
  private mapper: OrderMapperInterface;
  private manager: EntityManager;
  constructor(
    mapper: OrderMapperInterface,
    orderRepository: Repository<orders>,
    manager: EntityManager
  ) {
    this.orderRepository = orderRepository;
    this.mapper = mapper;
    this.manager = manager;
  }
  createOrder = async (order: OrderInput): Promise<Order | undefined> => {

    return await this.manager.transaction(async () => {
      let site: Site | undefined = undefined;
      let customer: People | undefined = undefined;
      if (order.site_id) {
        const tempSite = await siteAccess.siteById(order.site_id);
        if (tempSite) site = tempSite;
        else {
          throw new Error(
            `Failed to create order, no site with id ${order.site_id}`
          );
        }
      } else {
        order.first_name = order.first_name.toLowerCase();
        order.last_name = order.last_name.toLowerCase();
        const tempCustomer = await personAccess.personByFirstLastName(
          order.first_name,
          order.last_name
        );
        if (tempCustomer) customer = tempCustomer;
        else {
          await personAccess.createPerson({
            firstName: order.first_name,
            lastName: order.last_name,
          });
        }
      }
      let order_handled_date: Date | undefined = undefined;
      let handled_by_employee: EmployeeReturnType | undefined = undefined;
      const employee = await employeeAccess.employeeById(order.employee_id);
      if (!employee)
        throw new Error(
          `Failed to create order, no employee with id ${order.employee_id} exists`
        );
      if (!order.price)
        throw new Error("Failed to create order, no price was given");

      if (order.completed && employee) {
        order_handled_date = new Date();
        handled_by_employee = employee;
      }
      const newOrder = this.orderRepository.create({
        price: order.price,
        paid: order.paid,
        completed: order.completed,
        order_placed_date: new Date(),
        order_date: order.order_date,
        order_handled_date,
        payment_type: order.payment_type,
        created_by_employee: employee,
        handled_by_employee,
        person: customer,
        site,
      });
      const savedOrder = await this.orderRepository.save(newOrder);
      for (const productInput of order.products) {
        const product = await productAccess.productById(productInput.id);

        if (!product) {
          throw new Error(
            `Failed to create order, no product with id ${productInput.id} exists`
          );
        }

        await orderHasProductAccess.createOrderHasProduct({
          orderId: savedOrder.id,
          productId: product.id,
          amount: productInput.amount,
        });
      }
      const completeOrder = await this.orderRepository.findOne({
        where: { id: savedOrder.id },
      });
      if (!completeOrder) {
        throw new Error(
          "Failed to create order, an error occurred while saving"
        );
      }
      return this.mapper.orderMapper(completeOrder);
    });
  };
  updateSiteOfOrderToNull = async (site_id: number): Promise<void> => {
    await this.orderRepository.update(
      { site: { id: site_id } },
      { site: undefined }
    );
  };
  updateOrderCompleted = async (orderCompletedUpdate: OrderCompletedUpdate): Promise<Order | undefined> => {
    let order = await this.orderRepository.findOne({
      where: { id: orderCompletedUpdate.id },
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
    if (!order)
      throw new Error(`Failed to update order, no order with id ${orderCompletedUpdate.id}`)

    const employee = await employeeAccess.employeeById(orderCompletedUpdate.employee_id)
    if (!employee)
      throw new Error(`Failed to update order, no employe with id ${orderCompletedUpdate.employee_id}`)

    const format_employe = await employeeAccess.getOneEmployee(employee.first_name,employee.last_name)
    if (!format_employe)
      throw new Error(`Failed to update order, no employe with id ${orderCompletedUpdate.employee_id}`)

    if (!order?.paid && !orderCompletedUpdate.payment_type)
      throw new Error(`Failed to update order, order with id: ${orderCompletedUpdate.id} hasn't been paid yet`)
    else {
      order.paid = true
      order.completed = true
      order.payment_type = orderCompletedUpdate.payment_type
      order.handled_by_employee = format_employe
      order.order_handled_date = new Date()
    }
    console.log(order)

       await this.orderRepository.update({id: order.id},{paid : true,
      completed : true,
      payment_type : orderCompletedUpdate.payment_type,
      handled_by_employee : format_employe,
      order_handled_date : new Date()})
    return this.mapper.orderMapper(order)
  }
  orderBySite = async (id: number): Promise<Order[] | undefined> => {
    const result = await this.orderRepository.find({
      where: { site: { id } },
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
      throw new Error("Failed to fetch orders, no orders to fetch");
    }
    return this.mapper.ordersMapper(result);
  };
  orders = async (): Promise<Order[] | undefined> => {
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
      throw new Error("Failed to fetch orders, no orders to fetch");
    }
    return this.mapper.ordersMapper(result);
  };
  ordersByDate = async (date: string): Promise<Order[] | undefined> => {
    const order_date = new Date(date);
    order_date.setUTCHours(0, 0, 0, 101);
    const result = await this.orderRepository.find({
      where: { order_date: order_date },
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
      throw new Error("Failed to fetch orders, no orders to fetch");
    }
    return this.mapper.ordersMapper(result);
  };
  orderById = async (id: number): Promise<Order | undefined> => {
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
    return this.mapper.orderMapper(result);
  };
}
