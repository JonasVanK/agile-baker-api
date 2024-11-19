import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { orders } from "./orderEntity";
import { products } from "./productEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders_has_products" })
export class order_has_product {
   
    @PrimaryColumn()
    orders_id!: number;

   
    @PrimaryColumn()
    products_id!: number;

    
    @Column()
    amount!: number;

    
    @ManyToOne(() => orders, order => order.id)
    @JoinColumn({ name: "orders_id" })
    order!: orders;

   
    @ManyToOne(() => products, product => product.id)
    @JoinColumn({ name: "products_id" })
    product!: products;
}
