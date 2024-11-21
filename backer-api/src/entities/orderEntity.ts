import { Field,  ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { people } from "./peopleEntity";
import { sites } from "./siteEntity";
import { employees } from "./employeeEntity";
import { order_has_product } from "./orderHasProductEntity";

@ObjectType()
@Entity({ schema: "Bakerij", name: "orders" })
export class orders {
    
    @PrimaryGeneratedColumn()
    id: number;

    
    @Column({type: "numeric"})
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
    person: people;

    @ManyToOne(() => employees)
    @JoinColumn({ name: "employees_created_order_id"})
    created_by_employee: employees;

    @Field( { nullable: true })
    @ManyToOne(() => employees)
    @JoinColumn({ name: "employees_handeled_order_id" })
    handeled_by_employee: employees;

    @Field(() => sites, { nullable: true })
    @ManyToOne(() => sites)
    @JoinColumn({ name: "sites_id" })
    site: sites;

    @OneToMany(() => order_has_product, (orderProduct) => orderProduct.order, {
        cascade: true,
      })
      orderHasProducts: order_has_product[];
}
