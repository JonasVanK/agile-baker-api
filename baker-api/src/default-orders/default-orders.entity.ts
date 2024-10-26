import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Sites } from 'src/sites/sites.entitty';
import { DefaultOrderHasProducts } from 'src/default-order-has-products/default-order-has-products.entity';

@Entity('default_orders', { schema: 'Bakerij' })
export class DefaultOrders {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Sites, (site) => site.defaultOrders)
    site: Sites;

    @Column({ length: 10 })
    dayOfWeek: string;

    @OneToMany(() => DefaultOrderHasProducts, (defaultOrderHasProduct) => defaultOrderHasProduct.defaultOrder)
    products: DefaultOrderHasProducts[];
}
