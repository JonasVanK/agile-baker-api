import { DefaultOrders } from "src/default-orders/entities/default-order.entity";
import { Orders } from "src/orders/orders.entity";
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

    @ManyToMany(() => Orders, (order) => order.products)
    orders: Orders[];

    @ManyToMany(() => DefaultOrders, (defaultOrder) => defaultOrder.products)
    defaultOrders: DefaultOrders[];
}
