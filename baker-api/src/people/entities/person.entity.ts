import { Employee } from "src/employees/entities/employee.entity";
import { Orders } from "src/orders/orders.entity";
import { PrimaryGeneratedColumn, Column, OneToOne, OneToMany, Entity } from "typeorm";

@Entity('people', { schema: 'Bakerij' })
export class Person {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 45 })
    firstname: string;

    @Column({ length: 45 })
    lastname: string;

    @OneToOne(() => Employee, (employee) => employee.people)
    employee: Employee;

    @OneToMany(() => Orders, (order) => order.people)
    orders: Orders[];
}
