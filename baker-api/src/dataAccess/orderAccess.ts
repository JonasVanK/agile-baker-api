import { EntityManager, Repository } from "typeorm";
import { orders } from "../entities/ordersEntity";
import {
  DefaultOrder,
  EmployeeReturnType,
  Order,
  OrderInput,
  OrderProductInput,
  People,
  Site,
  OrderCompletedUpdate,
} from "../types";
import { getNextDateByDayOfWeek } from "../utils/dateUtils";
import { OrderAccessInterface } from "./interfaces";
import { OrderMapperInterface } from "../services/mappers/interfaces";
import {
  defaultOrderAccess,
  employeeAccess,
  orderHasProductAccess,
  personAccess,
  productAccess,
  siteAccess,
} from "../services/dependencyInjectionService";
export class OrderAccessImplementation implements OrderAccessInterface {
  private orderRepository: Repository<orders>;
  private mapper: OrderMapperInterface;
  private manager: EntityManager
  constructor(
    mapper: OrderMapperInterface,
    orderRepository: Repository<orders>,
    manager: EntityManager
  ) {
    this.orderRepository = orderRepository;
    this.mapper = mapper;
    this.manager = manager
  }

  createOrder = async (order: OrderInput): Promise<Order | undefined> => {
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
      if (order.first_name && order.last_name) {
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
    }
    let order_handled_date: Date | undefined = undefined;
    let handled_by_employee: EmployeeReturnType | undefined = undefined;
    const employee = await employeeAccess.employeeById(order.employee_id);
    const realEmployee = await employeeAccess.getOneEmployee(
      employee?.first_name ?? "",
      employee?.last_name ?? ""
    );
    if (!realEmployee)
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
      order_handled_date: order_handled_date || undefined,
      payment_type: order.payment_type,
      created_by_employee: realEmployee,
      handled_by_employee: handled_by_employee || undefined,
      person: customer ?? undefined,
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
      relations: [
        "person",
        "site",
        "created_by_employee",
        "created_by_employee.person",
        "handled_by_employee",
        "handled_by_employee.person",
        "orderHasProducts",
        "orderHasProducts.product",
      ],
    });
    if (!completeOrder) {
      throw new Error("Failed to create order, an error occurred while saving");
    }
    return this.mapper.orderMapper(completeOrder);
  };
  async createOrdersBySite(): Promise<Order[] | undefined> {
    const sites = await siteAccess.sites();

    const addedOrders: Order[] = [];
    if (sites) {
      for (let site = 0; site < sites.length; site++) {
        const siteId = sites.at(site)?.id;
        if (!siteId) {
          continue;
        }
        const defaultOrders = await defaultOrderAccess.defaultOrdersBySite(
          siteId
        );
        if (!defaultOrders) {
          continue;
        }
        for (
          let defaultOrderPosition = 0;
          defaultOrderPosition < defaultOrders.length;
          defaultOrderPosition++
        ) {
          const defaultOrder = defaultOrders.at(defaultOrderPosition);
          if (
            defaultOrder &&
            !(await this.defaultOrderHasOrder(defaultOrder))
          ) {
            const date = getNextDateByDayOfWeek(defaultOrder.day_of_week);
            date.setUTCHours(0, 0, 0, 101);
            let totalPrice = 0;
            const products: OrderProductInput[] = [];
            for (
              let product = 0;
              product < defaultOrder.products.length;
              product++
            ) {
              const { price, amount, id } = defaultOrder.products[product];
              totalPrice += price * amount;
              products.push({ id: id, amount: amount });
            }
            const toCreateOrder: OrderInput = {
              price: totalPrice,
              paid: true,
              completed: false,
              order_date: date.toISOString(),
              payment_type: "payconiq",
              site_id: defaultOrder.site_id,
              employee_id: 1,
              products: products,
            };
            const orders = await this.createOrder(toCreateOrder);
            if (orders) {
              const addOrder = await this.orderById(orders?.id);
              if (addOrder) {
                addedOrders.push(addOrder);
              }
            }
          }
        }
      }
    }
    return addedOrders;
  }
  updateSiteOfOrderToNull = async (site_id: number): Promise<void> => {
    await this.orderRepository.update(
      { site: { id: site_id } },
      { site: undefined }
    );
  };
  updateOrderCompleted = async (orderCompletedUpdate: OrderCompletedUpdate): Promise<Order | undefined> => {
    const order = await this.orderRepository.findOne({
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
  updateCreatedByEmployeeToAdminId = async (employeeId: number): Promise<void> => {
    const employee = await employeeAccess.employeeById(employeeId)
    const fullEmployee = await employeeAccess.getOneEmployee(
      employee?.first_name ?? "",
      employee?.last_name ?? "")
    const admin = await employeeAccess.getAdmin()

    if (!fullEmployee) {
      throw new Error(`Employee not found.`);
    }
  
    if (!admin) {
      throw new Error("No admin found to reassign orders.");
    }
    await this.orderRepository.update(
      { created_by_employee: fullEmployee },
      { created_by_employee: admin }
    );
  };
  updateHandledByEmployeeToAdminId = async (employeeId: number): Promise<void> => {
    const employee = await employeeAccess.employeeById(employeeId)
    const fullEmployee = await employeeAccess.getOneEmployee(
      employee?.first_name ?? "",
      employee?.last_name ?? "")
      const admin = await employeeAccess.getAdmin()

      if (!admin) {
        throw new Error("No admin found to reassign orders.");
      }

    await this.orderRepository.update(
      { handled_by_employee: fullEmployee || undefined },
      { handled_by_employee: admin }
    );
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
  deleteOrder = async (id: number): Promise<Order | undefined> => {
          return await this.manager.transaction(async () => {
              const order = await this.orderById(id);
              if (!order) {
                  throw new Error(`Failed to fetch order, no order with id ${id} exists`);
              }
  
              await orderHasProductAccess.deleteByOrderId(id);
              this.orderRepository.delete(id)
  
              return order;
          });
      }
  private defaultOrderHasOrder = async (
    defaultOrder: DefaultOrder
  ): Promise<boolean> => {
    const defaultOrderDate = getNextDateByDayOfWeek(defaultOrder.day_of_week);

    if (
      await this.getSiteOrderBySiteIdAndDate(
        defaultOrder.site_id,
        defaultOrderDate
      )
    ) {
      return true;
    }
    return false;
  };
  private getSiteOrderBySiteIdAndDate = async (
    siteId: number,
    date: Date
  ): Promise<orders | undefined> => {
    date.setUTCHours(0, 0, 0, 101);
    const site = await siteAccess.siteById(siteId);
    if (site) {
      const result = await this.orderRepository.find({
        where: { order_date: date, site: site },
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
        return undefined;
      }
      return result[0];
    }
    return undefined;
  };
}
