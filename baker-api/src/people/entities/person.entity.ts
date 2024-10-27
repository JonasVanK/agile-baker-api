import { Employee } from "src/employees/entities/employee.entity";
import { Order } from "src/orders/entities/order.entity";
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

    @OneToMany(() => Order, (order) => order.people)
    orders: Order[];
}
