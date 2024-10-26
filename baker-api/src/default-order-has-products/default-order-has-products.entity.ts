import { DefaultOrders } from 'src/default-orders/default-orders.entity';
import { Products } from 'src/products/products.entity';
import { Entity, Column, PrimaryColumn, ManyToOne } from 'typeorm';

@Entity('default_orders_has_products', { schema: 'Bakerij' })
export class DefaultOrderHasProducts {
    @PrimaryColumn()
    defaultOrderId: number;

    @PrimaryColumn()
    productsId: number;

    @ManyToOne(() => DefaultOrders, (defaultOrder) => defaultOrder.products)
    defaultOrder: DefaultOrders;

    @ManyToOne(() => Products, (product) => product.defaultOrders)
    product: Products;

    // Additional field for amount
    @Column()
    amount: number;
}
