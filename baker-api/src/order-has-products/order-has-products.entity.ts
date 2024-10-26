import { Orders } from 'src/orders/orders.entity';
import { Products } from 'src/products/products.entity';
import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';


@Entity('orders_has_products',{ schema: 'Bakerij' })
export class OrderHasProducts {

  @PrimaryColumn()
  orders_id: number;
  
  @PrimaryColumn()
  products_id: number;

  @Column()
  amount: number;

  @ManyToOne(() => Orders, (order) => order.id)
  order: Orders;

  @ManyToOne(() => Products, (product) => product.id)
  product: Products;
}