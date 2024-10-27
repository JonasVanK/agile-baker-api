import { Employee } from 'src/employees/entities/employee.entity';
import { Person } from 'src/people/entities/person.entity';
import { Product } from 'src/products/entities/product.entity';
import { Site } from 'src/sites/entities/site.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinTable, ManyToMany } from 'typeorm';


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

    @ManyToOne(() => Person, (people) => people.orders)
    people: Person;

    @ManyToOne(() => Employee, (employee) => employee.ordersCreated)
    employeeCreatedOrder: Employee;

    @ManyToOne(() => Employee, (employee) => employee.ordersHandled)
    employeeHandledOrder: Employee;

    @ManyToOne(() => Site, (site) => site.orders)
    site: Site;

    @ManyToMany(() => Product, (product) => product.orders)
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
    products: Product[];
}
