import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
//import { Employees } from '../employees/employees.entity'; 

@Entity({ schema: 'Bakerij' })
export class People {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 45 })
  firstname: string;

  @Column({ length: 45 })
  lastname: string;
    //Straks pas als ik employees aanmaak
  // @OneToOne(() => Employee, (employee) => employee.people)
  //employee: Employee;
}
