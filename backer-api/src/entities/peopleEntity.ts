import { Entity, Column, PrimaryGeneratedColumn } from "typeorm"

@Entity()
export class People {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: "varchar", nullable: false })
    first_name: string

    @Column("varchar", { nullable: false })
    last_name!: string
}