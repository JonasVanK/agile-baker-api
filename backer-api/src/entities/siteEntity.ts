import { ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Order } from "./orderEntity";
import { DefaultOrder } from "./defaultOrderEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "sites" })
export class Site {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @OneToMany(() => Order, order => order.site)
    orders: Order[];

    @OneToMany(() => DefaultOrder, defaultOrder => defaultOrder.site)
    defaultOrders: DefaultOrder[];
}
