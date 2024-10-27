import { DefaultOrders } from "src/default-orders/entities/default-order.entity";
import { Orders } from "src/orders/orders.entity";
import { PrimaryGeneratedColumn, Column, OneToMany, Entity } from "typeorm";


@Entity('sites', { schema: 'Bakerij' })
export class Site {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 45 })
    name: string;

    @OneToMany(() => Orders, (order) => order.site)
    orders: Orders[];

    @OneToMany(() => DefaultOrders, (defaultOrder) => defaultOrder.site)
    defaultOrders: DefaultOrders[];
}
