import {ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { sites } from "./siteEntity";
import { default_order_has_product } from "./defaultOrderHasProductEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders" })
export class default_orders {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    day_of_week: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

    @ManyToOne(() => sites)
    @JoinColumn({ name: "sites_id" })
    site: sites;

    @OneToMany(() => default_order_has_product, (product) => product.defaultOrder)
    products: default_order_has_product[];
}

