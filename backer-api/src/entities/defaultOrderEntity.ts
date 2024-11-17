import {ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Site } from "./siteEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders" })
export class DefaultOrder {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    dayOfWeek: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

    @ManyToOne(() => Site)
    @JoinColumn({ name: "sites_id" })
    site: Site;
}
