import { DefaultOrders } from 'src/default-orders/default-orders.entity';
import { Orders } from 'src/orders/orders.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';


@Entity('sites', { schema: 'Bakerij' })
export class Sites {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 45 })
    name: string;

    @OneToMany(() => Orders, (order) => order.site)
    orders: Orders[];

    @OneToMany(() => DefaultOrders, (defaultOrder) => defaultOrder.site)
    defaultOrders: DefaultOrders[];
}
