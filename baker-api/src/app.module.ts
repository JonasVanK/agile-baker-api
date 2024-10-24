import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsController } from './products/products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // of je externe database-host
      port: 5432,        
      username: 'your_db_username',
      password: 'your_db_password',
      database: 'your_db_name',
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // locatie van je entiteiten
      synchronize: true,  // Schakel uit in productie! Hiermee synchroniseer je de database automatisch
    }),
  ],
  controllers: [AppController, ProductsController],
  providers: [AppService],
})
export class AppModule {}
