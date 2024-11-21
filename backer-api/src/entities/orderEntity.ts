import { Field,  ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { people } from "./peopleEntity";
import { sites } from "./siteEntity";
import { employees } from "./employeeEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders" })
export class orders {
    
    @PrimaryGeneratedColumn()
    id: number;

    
    @Column()
    price: number;

    
    @Column()
    payed: boolean;

    
    @Column()
    completed: boolean;

   
    @Column()
    order_placed_date: Date;

    
    @Column()
    order_date: Date;

   
    @Column({ nullable: true })
    order_handeled_date: Date;

    
    @Column({ nullable: true })
    payment_type: 'cash' | 'payconic';

   
    @ManyToOne(() => people)
    @JoinColumn({ name: "people_id" })
    person: number;

    @ManyToOne(() => employees)
    @JoinColumn({ name: "employees_created_order_id"})
    created_by_employee: number;

    @Field( { nullable: true })
    @ManyToOne(() => employees)
    @JoinColumn({ name: "employees_handeled_order_id" })
    handeled_by_employee: number;

    @Field(() => sites, { nullable: true })
    @ManyToOne(() => sites, { nullable: true })
    @JoinColumn({ name: "sites_id" })
    site: sites | null ;
}
