import { ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Order } from "./orderEntity";
import { Product } from "./productEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders_has_products" })
export class OrderHasProduct {
    @PrimaryColumn()
    ordersId: number;

    @PrimaryColumn()
    productsId: number;

    @Column()
    amount: number;

    @ManyToOne(() => Order, order => order.id)
    @JoinColumn({ name: "orders_id" })
    order: Order;

    @ManyToOne(() => Product, product => product.id)
    @JoinColumn({ name: "products_id" })
    product: Product;
}
