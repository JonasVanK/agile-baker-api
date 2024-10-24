import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Products } from './products/products.entity';
import { People } from './people/people.entity';
import { Employees } from './Employees/employees.entity';
import { Orders } from './Orders/orders.entity';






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
        Products,
        People,
        Employees,
        Orders,
        ], 
      synchronize: true,  // Schakel uit in productie! Hiermee synchroniseer je de database automatisch
    }),
  ],
})
export class AppModule {}
