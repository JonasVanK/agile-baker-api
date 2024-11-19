import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { orders } from "./orderEntity";
import { products } from "./productEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders_has_products" })
export class order_has_product {
    @Field(() => Int)
    @PrimaryColumn()
    orders_id!: number;

    @Field(() => Int)
    @PrimaryColumn()
    products_id!: number;

    @Field(() => Int)
    @Column()
    amount!: number;

    @Field(() => orders)
    @ManyToOne(() => orders, order => order.id)
    @JoinColumn({ name: "orders_id" })
    order!: orders;

    @Field(() => products)
    @ManyToOne(() => products, product => product.id)
    @JoinColumn({ name: "products_id" })
    product!: products;
}
