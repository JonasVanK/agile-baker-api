import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { products } from "./productEntity";
import { default_orders } from "./defaultOrderEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders_has_products" })
export class default_order_has_product {
    @Field(() => Int)
    @PrimaryColumn()
    default_orders_id!: number;

    @Field(() => Int)
    @PrimaryColumn()
    products_id!: number;

    @Field(() => Int)
    @Column()
    amount!: number;

    
    @ManyToOne(() => products)
    @JoinColumn({ name: "products_id" })
    product!: number;

    
    @ManyToOne(() => default_orders)
    @JoinColumn({ name: "default_orders_id" })
    defaultOrder!: number;
}
