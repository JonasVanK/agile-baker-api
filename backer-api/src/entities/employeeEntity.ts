import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { People } from "./peopleEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "employees" })
export class Employee {
    @Field(() => Int)
    @PrimaryColumn()
    people_id: number;

    @Field()
    @Column()
    is_admin: boolean;

    @Field()
    @Column()
    password: string;

    @Field()
    @Column()
    image: string;

    @Field()
    @Column()
    active: boolean;

    @Field()
    @Column()
    difficulty: boolean;

    @Field(() => People)
    @OneToOne(() => People)
    @JoinColumn({ name: "people_id" })
    person: People;
}
