import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/entities/product.entity';
import { Person } from './people/entities/person.entity';
import { Employee } from './employees/entities/employee.entity';
import { Order } from './orders/entities/order.entity';
import { Site } from './sites/entities/site.entity';
import { OrderHasProducts } from './order-has-products/entities/order-has-products.entity';
import { DefaultOrderHasProducts } from './default-order-has-products/entities/default-order-has-products.entity';
import { PeopleModule } from './people/people.module';
import { SitesModule } from './sites/sites.module';
import { ProductsModule } from './products/products.module';
import { EmployeesModule } from './employees/employees.module';
import { OrdersModule } from './orders/orders.module';
import { DefaultOrdersModule } from './default-orders/default-orders.module';
import { DefaultOrders } from './default-orders/entities/default-order.entity';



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
        Person,
        Employee,
        Site,
        Order,
        Product,
        DefaultOrders,
        OrderHasProducts,
        DefaultOrderHasProducts,
        ], 
      synchronize: true,  // Schakel uit in productie! Hiermee synchroniseer je de database automatisch
    }),
    PeopleModule,
    SitesModule,
    ProductsModule,
    EmployeesModule,
    OrdersModule,
    DefaultOrdersModule
  ],
})
export class AppModule {}
