import { ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { sites } from "./sitesEntity";
import { default_order_has_products } from "./defaultOrderHasProductsEntity";
import { WeekDay } from "../types";

@ObjectType()
@Entity({ schema: "Baker", name: "default_orders" })
export class default_orders {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    day_of_week: WeekDay;

    @ManyToOne(() => sites)
    @JoinColumn({ name: "sites_id" })
    site: sites;

    @OneToMany(() => default_order_has_products, orderProduct => orderProduct.defaultOrder)
    defaultOrderProducts: default_order_has_products[];
}