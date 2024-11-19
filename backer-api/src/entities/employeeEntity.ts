import { Field, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { people } from "./peopleEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "employees" })
export class employees {
   
    @PrimaryColumn()
    people_id!: number;

   
    @Column()
    is_admin!: boolean;

    
    @Column()
    password!: string;

    
    @Column()
    image!: string;

    
    @Column()
    active!: boolean;

   
    @Column()
    difficulty!: boolean;

    
    @OneToOne(() => people)
    @JoinColumn({ name: "people_id" })
    person!: people;
}
