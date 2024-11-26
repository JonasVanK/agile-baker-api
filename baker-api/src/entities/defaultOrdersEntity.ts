import { ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { sites } from "./sitesEntity";

@ObjectType()
@Entity({ schema: "Baker", name: "default_orders" })
export class default_orders {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    day_of_week: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

    @ManyToOne(() => sites)
    @JoinColumn({ name: "sites_id" })
    site: sites;
}