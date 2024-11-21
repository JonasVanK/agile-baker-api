import {  ObjectType } from "type-graphql";
import { Entity, Column, ManyToOne, JoinColumn, PrimaryColumn } from "typeorm";
import { orders } from "./orderEntity";
import { products } from "./productEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders_has_products" })
export class order_has_product {
    
    @PrimaryColumn()
    orders_id: number; // Part of the composite primary key

    @PrimaryColumn()
    products_id: number; // Part of the composite primary key

    @Column()
    amount: number;

    @ManyToOne(() => orders, (order) => order.orderHasProducts, { nullable: false })
    @JoinColumn({ name: "orders_id" })
    order: orders;
    
    @ManyToOne(() => products, (product) => product.id, { nullable: false })
    @JoinColumn({ name: "products_id" })
    product: products;
}
