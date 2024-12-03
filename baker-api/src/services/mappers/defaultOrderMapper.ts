import { default_orders } from "../../entities/defaultOrdersEntity";
import { DefaultOrder, WeekDay } from "../../types/index";
import { DefaultOrderMapperInterface } from "./interfaces";

export class DefaultOrderMapperImplementation implements DefaultOrderMapperInterface {
  DefaultOrdersMapper = (result: default_orders[]): DefaultOrder[] => {
    return result.map((order) => this.DefaultOrderMapper(order));
  };
  DefaultOrderMapper = (order: default_orders): DefaultOrder => {
    const {
      id: default_order_id,
      site,
      day_of_week,
      defaultOrderProducts,
    } = order;

    const mappedOrder: DefaultOrder = {
      id: default_order_id,
      site_id: site?.id || 0,
      day_of_week: WeekDay[day_of_week],
      products: [],
    };

    if (defaultOrderProducts) {
      defaultOrderProducts.forEach((orderProduct) => {
        const product = orderProduct.product;

        mappedOrder.products.push({
          id: product.id,
          product_name: product.product_name,
          price: product.price,
          image: product.image,
          day_of_week: WeekDay[day_of_week],
          amount: orderProduct.amount,
        });
      });
    }

    return mappedOrder;
  };
}
