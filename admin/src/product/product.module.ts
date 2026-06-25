import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import 'dotenv/config';

@Module({
  imports: [TypeOrmModule.forFeature([Product]),
  ClientsModule.register([
    {
      name: 'PRODUCT_SERVICE',
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RMQ_MAIN_HOST as string],
        queue: 'main_queue',
        queueOptions: {
          durable: false
        },
      },
    },
  ]),],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule { }
