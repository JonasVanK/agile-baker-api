import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Order } from "./orderEntity";
import { DefaultOrder } from "./defaultOrderEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "sites" })
export class Site {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    name: string;

    @Field(() => [Order])
    @OneToMany(() => Order, order => order.site)
    orders: Order[];

    @Field(() => [DefaultOrder])
    @OneToMany(() => DefaultOrder, defaultOrder => defaultOrder.site)
    defaultOrders: DefaultOrder[];
}
