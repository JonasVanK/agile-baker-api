import { Order } from "src/orders/entities/order.entity";
import { Person } from "src/people/entities/person.entity";
import { PrimaryColumn, Column, OneToOne, OneToMany, Entity } from "typeorm";

@Entity('employees', { schema: 'Bakerij' })
export class Employee {
    @PrimaryColumn()
    peopleId: number;

    @Column()
    isAdmin: boolean;

    @Column('text')
    password: string;

    @Column('text')
    image: string;

    @Column({ default: true })
    active: boolean;

    @Column()
    difficulty: boolean;

    @OneToOne(() => Person, (people) => people.employee)
    people: Person;

    @OneToMany(() => Order, (order) => order.employeeCreatedOrder)
    ordersCreated: Order[];

    @OneToMany(() => Order, (order) => order.employeeHandledOrder)
    ordersHandled: Order[];
}
