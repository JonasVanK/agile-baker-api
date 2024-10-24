import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { People } from '../people/people.entity';
import { Employees } from '../employees/employees.entity';
//import { Sites } from '../sites/sites.entity';

@Entity({ schema: 'Bakerij' })
export class Orders {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal')
  price: number;

  @Column({ default: false })
  payed: boolean;

  @Column()
  completed: boolean;

  @Column('timestamp')
  order_placed_date: Date;

  @Column('timestamp')
  order_handeled_date: Date;

  @Column({ length: 10 })
  payment_type: string;

  @ManyToOne(() => People, (people) => people.id)
  @JoinColumn({ name: 'people_id' })
  people: People;

  @ManyToOne(() => Employees)
  @JoinColumn({ name: 'employees_created_order_id' })
  employeesCreatedOrder: Employees;
/*
  @ManyToOne(() => Sites)
  @JoinColumn({ name: 'sites_id' })
  site: Sites;*/
//test test
  @ManyToOne(() => Employees)
  @JoinColumn({ name: 'employees_handeled_order_id' })
  employeesHandeledOrder: Employees;
}
