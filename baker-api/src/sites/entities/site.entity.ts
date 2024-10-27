import { DefaultOrders } from "src/default-orders/default-orders.entity";
import { Order } from "src/orders/entities/order.entity";
import { PrimaryGeneratedColumn, Column, OneToMany, Entity } from "typeorm";


@Entity('sites', { schema: 'Bakerij' })
export class Site {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 45 })
    name: string;

    @OneToMany(() => Order, (order) => order.site)
    orders: Order[];

    @OneToMany(() => DefaultOrders, (defaultOrder) => defaultOrder.site)
    defaultOrders: DefaultOrders[];
}
