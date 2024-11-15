import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Product } from "./productEntity";
import { DefaultOrder } from "./defaultOrderEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders_has_products" })
export class DefaultOrderHasProduct {
    @Field(() => Int)
    @PrimaryColumn()
    defaultOrdersId: number;

    @Field(() => Int)
    @PrimaryColumn()
    productsId: number;

    @Field(() => Int)
    @Column()
    amount: number;

    @Field(() => Product)
    @ManyToOne(() => Product)
    @JoinColumn({ name: "products_id" })
    product: Product;

    @Field(() => DefaultOrder)
    @ManyToOne(() => DefaultOrder)
    @JoinColumn({ name: "default_orders_id" })
    defaultOrder: DefaultOrder;
}
