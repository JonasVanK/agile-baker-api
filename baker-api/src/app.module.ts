import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/entities/product.entity';
import { Person } from './people/entities/person.entity';
import { Employees } from './employees/employees.entity';
import { Orders } from './orders/orders.entity';
import { Site } from './sites/entities/site.entity';
import { DefaultOrders } from './default-orders/default-orders.entity';
import { OrderHasProducts } from './order-has-products/order-has-products.entity';
import { DefaultOrderHasProducts } from './default-order-has-products/default-order-has-products.entity';
import { PeopleModule } from './people/people.module';
import { SitesModule } from './sites/sites.module';
import { OrderHasProductsService } from './order-has-products/order-has-products.service';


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
        Employees,
        Site,
        Orders,
        Product,
        DefaultOrders,
        OrderHasProducts,
        DefaultOrderHasProducts,
        ], 
      synchronize: true,  // Schakel uit in productie! Hiermee synchroniseer je de database automatisch
    }),
    PeopleModule,
    SitesModule
  ],
  providers: [OrderHasProductsService],
})
export class AppModule {}
