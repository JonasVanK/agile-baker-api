import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Site } from 'src/sites/entities/site.entity';
import { DefaultOrderHasProducts } from 'src/default-order-has-products/default-order-has-products.entity';

@Entity('default_orders', { schema: 'Bakerij' })
export class DefaultOrders {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Site, (site) => site.defaultOrders)
    site: Site;

    @Column({ length: 10 })
    dayOfWeek: string;

    @OneToMany(() => DefaultOrderHasProducts, (defaultOrderHasProduct) => defaultOrderHasProduct.defaultOrder)
    products: DefaultOrderHasProducts[];
}
