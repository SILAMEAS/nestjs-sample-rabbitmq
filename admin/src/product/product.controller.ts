import { Body, Controller, Delete, Get, Inject, Param, Patch, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService, @Inject('PRODUCT_SERVICE') private readonly productClient: ClientProxy) { }

  @Post()
  async create(@Body() createProductDto: CreateProductDto) {
    const product = await this.productService.create(createProductDto);
    console.log("creating : ",product)
    this.productClient.emit('insert_product', product);
    return product;
  }

  @Get()
  findAll() {
    this.productClient.emit('gets_product', { message: 'Product Listing' });
    return this.productService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const product = this.productService.findOne(+id);
    this.productClient.emit('get_product', product);
    return product;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    const product = this.productService.update(+id, updateProductDto);
    this.productClient.emit('get_product', product);
    return product;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    this.productClient.emit('delete_product', id);
    return this.productService.remove(+id);
  }
}
