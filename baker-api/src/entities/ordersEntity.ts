import { Field, ObjectType } from "type-graphql";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { people } from "./peopleEntity";
import { sites } from "./sitesEntity";
import { employees } from "./employeesEntity";
import { order_has_products } from "./orderHasProductsEntity";

@ObjectType()
@Entity({ schema: "Baker", name: "orders" })
export class orders {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "decimal" })
  price: number;

  @Column()
  paid: boolean;

  @Column()
  completed: boolean;

  @Column()
  order_placed_date: Date;

  @Column()
  order_date: Date;

  @Column({ nullable: true })
  order_handled_date: Date;

  @Column({ nullable: true })
  payment_type: 'cash' | 'payconiq' | 'bancontact';

  @Field(() => people , { nullable: true })
  @ManyToOne(() => people)
  @JoinColumn({ name: "people_id" })
  person: people;

  @ManyToOne(() => employees)
  @JoinColumn({ name: "employees_created_order_id" })
  created_by_employee: employees;

  @Field({ nullable: true })
  @ManyToOne(() => employees)
  @JoinColumn({ name: "employees_handled_order_id" })
  handled_by_employee: employees;

  @Field(() => sites, { nullable: true })
  @ManyToOne(() => sites)
  @JoinColumn({ name: "sites_id" })
  site: sites;

  @OneToMany(() => order_has_products, (orderProduct) => orderProduct.order, {
    cascade: true,
  })
  orderHasProducts: order_has_products[];
}