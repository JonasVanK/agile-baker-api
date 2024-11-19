import {ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { sites } from "./siteEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders" })
export class DefaultOrder {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    day_of_week!: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

    @ManyToOne(() => sites)
    @JoinColumn({ name: "sites_id" })
    site!: sites;
}
