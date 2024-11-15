import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Order } from "./orderEntity";
import { Product } from "./productEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders_has_products" })
export class OrderHasProduct {
    @Field(() => Int)
    @PrimaryColumn()
    ordersId: number;

    @Field(() => Int)
    @PrimaryColumn()
    productsId: number;

    @Field(() => Int)
    @Column()
    amount: number;

    @Field(() => Order)
    @ManyToOne(() => Order, order => order.id)
    @JoinColumn({ name: "orders_id" })
    order: Order;

    @Field(() => Product)
    @ManyToOne(() => Product, product => product.id)
    @JoinColumn({ name: "products_id" })
    product: Product;
}
