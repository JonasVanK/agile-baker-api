import { Orders } from 'src/orders/orders.entity';
import { People } from 'src/people/people.entity';
import { Entity, PrimaryColumn, Column, OneToOne, ManyToOne, OneToMany } from 'typeorm';

@Entity('employees', { schema: 'Bakerij' })
export class Employees {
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

    @OneToOne(() => People, (people) => people.employee)
    people: People;

    @OneToMany(() => Orders, (order) => order.employeeCreatedOrder)
    ordersCreated: Orders[];

    @OneToMany(() => Orders, (order) => order.employeeHandledOrder)
    ordersHandled: Orders[];
}
