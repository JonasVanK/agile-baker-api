import { Entity, Column, PrimaryGeneratedColumn, OneToOne } from 'typeorm';
import { Employees } from '../employees/employees.entity'; 

@Entity({ schema: 'Bakerij' })
export class People {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 45 })
  firstname: string;

  @Column({ length: 45 })
  lastname: string;

  @OneToOne(() => Employees, (employee) => employee.people)
  employee: Employees;
}
