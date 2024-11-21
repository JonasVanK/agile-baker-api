import { ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { products } from "./productEntity";
import { default_orders } from "./defaultOrderEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders_has_products" })
export class default_order_has_product {

    @PrimaryColumn()
    default_orders_id: number;


    @PrimaryColumn()
    products_id: number;


    @Column()
    amount: number;


    @ManyToOne(() => products)
    @JoinColumn({ name: "products_id" })
    product: number;


    @ManyToOne(() => default_orders, (defaultOrder) => defaultOrder.products, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'default_orders_id' })
    defaultOrder: default_orders;
}
