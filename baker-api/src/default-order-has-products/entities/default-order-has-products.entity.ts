import { DefaultOrders } from 'src/default-orders/entities/default-order.entity';
import { Product } from 'src/products/entities/product.entity';
import { Entity, Column, PrimaryColumn, ManyToOne } from 'typeorm';

@Entity('default_orders_has_products', { schema: 'Bakerij' })
export class DefaultOrderHasProducts {
    @PrimaryColumn()
    defaultOrderId: number;

    @PrimaryColumn()
    productsId: number;

    @ManyToOne(() => DefaultOrders, (defaultOrder) => defaultOrder.products)
    defaultOrder: DefaultOrders;

    @ManyToOne(() => Product, (product) => product.defaultOrders)
    product: Product;

    // Additional field for amount
    @Column()
    amount: number;
}
