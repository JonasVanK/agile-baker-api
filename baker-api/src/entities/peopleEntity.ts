import { Entity, Column, PrimaryGeneratedColumn } from "typeorm"

@Entity({ schema: "Baker", name: "people" })
export class people {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    first_name: string

    @Column()
    last_name: string
}