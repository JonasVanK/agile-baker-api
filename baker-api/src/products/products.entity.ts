import { DefaultOrders } from 'src/default-orders/default-orders.entity';
import { Orders } from 'src/orders/orders.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';


@Entity('products', { schema: 'Bakerij' })
export class Products {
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
