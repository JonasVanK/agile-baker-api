import { DefaultOrders } from "src/default-orders/entities/default-order.entity";
import { Order } from "src/orders/entities/order.entity";
import { PrimaryGeneratedColumn, Column, ManyToMany, Entity } from "typeorm";


@Entity('products', { schema: 'Bakerij' })
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 45 })
    productName: string;

    @Column('decimal')
    price: number;

    @Column('text')
    image: string;

    @ManyToMany(() => Order, (order) => order.products)
    orders: Order[];

    @ManyToMany(() => DefaultOrders, (defaultOrder) => defaultOrder.products)
    defaultOrders: DefaultOrders[];
}
