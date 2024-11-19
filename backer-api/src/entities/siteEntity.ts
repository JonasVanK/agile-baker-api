import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { orders } from "./orderEntity";
import { default_orders } from "./defaultOrderEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "sites" })
export class sites {
   
    @PrimaryGeneratedColumn()
    id!: number;

   
    @Column()
    name!: string;

   
    @OneToMany(() => orders, order => order.site)
    orders!: orders;

    
    @OneToMany(() => default_orders, defaultOrder => defaultOrder.site)
    defaultOrders!: default_orders;
}
