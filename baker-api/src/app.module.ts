import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Products } from './products/products.entity';
import { People } from './people/people.entity';
import { Employees } from './employees/employees.entity';
import { Orders } from './orders/orders.entity';
import { Sites } from './sites/sites.entitty';
import { DefaultOrders } from './default-orders/default-orders.entity';
import { OrderHasProducts } from './order-has-products/order-has-products.entity';
import { DefaultOrderHasProducts } from './default-order-has-products/default-order-has-products.entity';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // of je externe database-host
      port: 5432,        
      username: 'postgres',
      password: 'admin',
      database: 'Bakerij',
      entities: [
        People,
        Employees,
        Sites,
        Orders,
        Products,
        DefaultOrders,
        OrderHasProducts,
        DefaultOrderHasProducts,
        ], 
      synchronize: true,  // Schakel uit in productie! Hiermee synchroniseer je de database automatisch
    }),
  ],
})
export class AppModule {}
