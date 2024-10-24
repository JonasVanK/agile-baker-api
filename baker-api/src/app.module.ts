import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsController } from './products/products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsService } from './products/products.service';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // of je externe database-host
      port: 5432,        
      username: 'postgres',
      password: 'admin',
      database: 'Bakerij',
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // locatie van je entiteiten
      synchronize: true,  // Schakel uit in productie! Hiermee synchroniseer je de database automatisch
    }),
  ],
  controllers: [AppController, ProductsController],
  providers: [AppService, ProductsService],
})
export class AppModule {}
