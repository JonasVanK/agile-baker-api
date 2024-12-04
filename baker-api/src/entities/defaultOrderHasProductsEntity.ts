import { ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { products } from "./productsEntity";
import { default_orders } from "./defaultOrdersEntity";

@ObjectType()
@Entity({ schema: "Baker", name: "default_orders_has_products" })
export class default_order_has_products {
    @PrimaryColumn()
    default_orders_id: number;

    @PrimaryColumn()
    products_id: number;

    @Column()
    amount: number;

    @ManyToOne(() => products)
    @JoinColumn({ name: "products_id" })
    product: products;

    @ManyToOne(() => default_orders)
    @JoinColumn({ name: "default_orders_id" })
    defaultOrder: default_orders;
}