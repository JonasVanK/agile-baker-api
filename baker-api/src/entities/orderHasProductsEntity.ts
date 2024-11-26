import { ObjectType } from "type-graphql";
import { Entity, Column, ManyToOne, JoinColumn, PrimaryColumn } from "typeorm";
import { orders } from "./ordersEntity";
import { products } from "./productsEntity";

@ObjectType()
@Entity({ schema: "Baker", name: "orders_has_products" })
export class order_has_products {
    @PrimaryColumn()
    orders_id: number;

    @PrimaryColumn()
    products_id: number;

    @Column()
    amount: number;

    @ManyToOne(() => orders, (order) => order.orderHasProducts, { nullable: false })
    @JoinColumn({ name: "orders_id" })
    order: orders;

    @ManyToOne(() => products, (product) => product.id, { nullable: false })
    @JoinColumn({ name: "products_id" })
    product: products;
}