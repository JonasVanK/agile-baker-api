import { Entity, Column, ManyToOne, JoinColumn, PrimaryColumn } from 'typeorm';
import { DefaultOrders } from 'src/default-orders/default-orders.entity';
import { Products } from 'src/products/products.entity';

@Entity({ schema: 'Bakerij' })
export class DefaultOrdersHasProducts {

  @PrimaryColumn('number')
  default_orders_id: number;

  @PrimaryColumn('number')
  products_id: number;

  @ManyToOne(() => DefaultOrders, (defaultOrder) => defaultOrder.id)
  @JoinColumn({ name: 'default_orders_id' })
  default_order: DefaultOrders;

  @ManyToOne(() => Products, (product) => product.id)
  @JoinColumn({ name: 'products_id' })
  product: Products;

  @Column('number')
  amount: number;
}
