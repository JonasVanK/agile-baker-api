import { Entity, Column, PrimaryGeneratedColumn } from "typeorm"

@Entity({ schema: "Bakerij", name: "people" })
export class People {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    first_name!: string

    @Column()
    last_name!: string
}