import { ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Product } from "./productEntity";
import { DefaultOrder } from "./defaultOrderEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders_has_products" })
export class DefaultOrderHasProduct {
    @PrimaryColumn()
    defaultOrdersId: number;


    @PrimaryColumn()
    productsId: number;


    @Column()
    amount: number;

    @ManyToOne(() => Product)
    @JoinColumn({ name: "products_id" })
    product: Product;

    @ManyToOne(() => DefaultOrder)
    @JoinColumn({ name: "default_orders_id" })
    defaultOrder: DefaultOrder;
}
