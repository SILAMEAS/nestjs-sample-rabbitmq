import { Controller, Get } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';
import { Product } from './entities/product.entity';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }
  @Get()
  async GetAll(){
    return this.productsService.findAll()
  }

  @EventPattern('gets_product')
  GetsEvent(data: Product[]) {
    console.log("GetsEvent :", data)
    return this.productsService.findAll();
  }
  @EventPattern('get_product')
  GetEvent(data: Product) {
    console.log("GetEvent :", data)
    return this.productsService.findAll();
  }
  @EventPattern('insert_product')
  async InsertEvent(data: CreateProductDto) {
    console.log("InsertEvent :", data)
    return this.productsService.create(data);
  }
  @EventPattern('update_product')
  updateEvent(data: Product) {
    console.log("updateEvent :", data)
    return this.productsService.update(data.id, data);
  }
  @EventPattern('delete_product')
  deleteEvent(data: Product) {
    console.log("deleteEvent :", data)
    return this.productsService.remove(data.id);
  }
}
