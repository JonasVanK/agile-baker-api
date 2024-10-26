import { Orders } from 'src/orders/orders.entity';
import { Products } from 'src/products/products.entity';
import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';


@Entity({ schema: 'order-has-products' })
export class OrderHasProducts {

  @PrimaryColumn()
  orders_id: number;
  
  @PrimaryColumn()
  products_id: number;

  @Column('number')
  amount: number;

  @ManyToOne(() => Orders, (order) => order.id)
  @JoinColumn({ name: 'orders_id' })
  order: Orders;

  @ManyToOne(() => Products, (product) => product.id)
  @JoinColumn({ name: 'products_id' })
  product: Products;
}