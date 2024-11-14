import { Field, Float, Int, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { People } from "./peopleEntity";
import { Employee } from "./employeeEntity";
import { Site } from "./siteEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders" })
export class Order {
    @Field(() => Int)
    @PrimaryGeneratedColumn()
    id: number;

    @Field(() => Float)
    @Column()
    price: number;

    @Field()
    @Column()
    payed: boolean;

    @Field()
    @Column()
    completed: boolean;

    @Field()
    @Column()
    orderPlacedDate: Date;

    @Field({ nullable: true })
    @Column()
    orderHandeledDate: Date;

    @Field({ nullable: true })
    @Column()
    paymentType: 'cash' | 'payconic';

    @Field(() => People, { nullable: true })
    @ManyToOne(() => People)
    @JoinColumn({ name: "people_id" })
    person: People;

    @Field(() => Employee, { nullable: true })
    @ManyToOne(() => Employee)
    @JoinColumn({ name: "employees_created_order_id" })
    createdByEmployee: Employee;

    @Field(() => Site)
    @ManyToOne(() => Site)
    @JoinColumn({ name: "sites_id" })
    site: Site;

    @Field(() => Employee, { nullable: true })
    @ManyToOne(() => Employee)
    @JoinColumn({ name: "employees_handeled_order_id" })
    handeledByEmployee: Employee;
}
