import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { sites } from "./siteEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders" })
export class default_orders {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id!: number;

    @Field()
    @Column()
    day_of_week!: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

    @Field(() => sites)
    @ManyToOne(() => sites)
    @JoinColumn({ name: "sites_id" })
    site!: sites;
}
