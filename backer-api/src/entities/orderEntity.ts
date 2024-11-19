import { Field, Float, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { people } from "./peopleEntity";
import { sites } from "./siteEntity";
import { employees } from "./employeeEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders" })
export class orders {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id!: number;

    @Field(() => Float)
    @Column()
    price!: number;

    @Field()
    @Column()
    payed!: boolean;

    @Field()
    @Column()
    completed!: boolean;

    @Field()
    @Column()
    order_placed_date!: Date;

    @Field()
    @Column()
    order_date!: Date;

    @Field({ nullable: true })
    @Column({ nullable: true })
    order_handeled_date!: Date;

    @Field({ nullable: true })
    @Column({ nullable: true })
    payment_type!: 'cash' | 'payconic';

    @Field(() => Int, { nullable: true })
    @ManyToOne(() => people)
    @JoinColumn({ name: "people_id" })
    person!: number;

    @Field(() => Int, { nullable: true })
    @Column({ name: "employees_created_order_id", nullable: true })
    created_by_employee!: number;

    @Field(() => Int, { nullable: true })
    @Column({ name: "employees_handeled_order_id", nullable: true })
    handeled_by_employee!: number;

    @Field(() => Int, { nullable: true })
    @ManyToOne(() => sites)
    @JoinColumn({ name: "sites_id" })
    site!: number;
}
