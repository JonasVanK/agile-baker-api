import { Order } from 'src/orders/entities/order.entity';
import { Product } from 'src/products/entities/product.entity';
import { Entity, Column, PrimaryColumn, ManyToOne } from 'typeorm';


@Entity('orders_has_products',{ schema: 'Bakerij' })
export class OrderHasProducts {

  @PrimaryColumn()
  orders_id: number;
  
  @PrimaryColumn()
  products_id: number;

  @Column()
  amount: number;

  @ManyToOne(() => Order, (order) => order.id)
  order: Order;

  @ManyToOne(() => Product, (product) => product.id)
  product: Product;
}