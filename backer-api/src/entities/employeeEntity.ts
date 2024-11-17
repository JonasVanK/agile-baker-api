import { ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { People } from "./peopleEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "employees" })
export class Employee {
    @PrimaryColumn()
    people_id: number;

    @Column()
    is_admin: boolean;

    @Column()
    password: string;

    @Column()
    image: string;

    @Column()
    active: boolean;

    @Column()
    difficulty: boolean;

    @OneToOne(() => People)
    @JoinColumn({ name: "people_id" })
    person: People;
}
