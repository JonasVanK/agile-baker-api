import { Employees } from 'src/employees/employees.entity';
import { People } from 'src/people/people.entity';
import { Products } from 'src/products/products.entity';
import { Sites } from 'src/sites/sites.entitty';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinTable, ManyToMany } from 'typeorm';


@Entity('orders', { schema: 'Bakerij' })
export class Orders {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('decimal')
    price: number;

    @Column({ default: false })
    payed: boolean;

    @Column()
    completed: boolean;

    @Column()
    orderPlacedDate: Date;

    @Column()
    orderHandledDate: Date;

    @Column({ length: 10 })
    paymentType: string;

    @ManyToOne(() => People, (people) => people.orders)
    people: People;

    @ManyToOne(() => Employees, (employee) => employee.ordersCreated)
    employeeCreatedOrder: Employees;

    @ManyToOne(() => Employees, (employee) => employee.ordersHandled)
    employeeHandledOrder: Employees;

    @ManyToOne(() => Sites, (site) => site.orders)
    site: Sites;

    @ManyToMany(() => Products, (product) => product.orders)
    @JoinTable({
        name: 'orders_has_products', // Junction table name
        joinColumn: {
            name: 'orders_id',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {  
            name: 'products_id',
            referencedColumnName: 'id',
        },
    })
    products: Products[];
}
