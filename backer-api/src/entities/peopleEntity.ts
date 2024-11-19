import { Field, Int } from "type-graphql"
import { Entity, Column, PrimaryGeneratedColumn } from "typeorm"

@Entity({ schema: "Bakerij", name: "people" })
export class people {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id!: number

    @Field()
    @Column()
    first_name!: string

    @Field()
    @Column()
    last_name!: string
}