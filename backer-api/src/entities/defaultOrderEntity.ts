import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Site } from "./siteEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "default_orders" })
export class DefaultOrder {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    dayOfWeek: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

    @Field(() => Site)
    @ManyToOne(() => Site)
    @JoinColumn({ name: "sites_id" })
    site: Site;
}
