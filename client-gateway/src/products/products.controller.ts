import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { PaginationDto } from 'src/common';
import { PRODUCT_SERVICE } from 'src/config';

import { Product } from './entities/product.entity';
import { CreateProductDto } from 'src/common/dto/create-product.dto';
import { UpdateProductDto } from 'src/common/dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly productsClient: ClientProxy,
  ) {}

  @Post()
  async createProduct(@Body() createProductDto: CreateProductDto) {
    try {
      const response = await firstValueFrom(
        this.productsClient.send<Product>(
          { cmd: 'create-product' },
          createProductDto,
        ),
      );
      return response;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Get()
  findAllProducts(@Query() paginationDto: PaginationDto) {
    return this.productsClient.send(
      { cmd: 'find-all-products' },
      paginationDto,
    );
  }

  @Get(':id')
  async findOneProduct(@Param('id') id: string) {
    try {
      const response = await firstValueFrom(
        this.productsClient.send<Product>({ cmd: 'find-one-product' }, { id }),
      );
      return response;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Patch(':id')
  async updateProduct(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    try {
      const response = await firstValueFrom(
        this.productsClient.send<Product>(
          { cmd: 'update-product' },
          { id, ...updateProductDto },
        ),
      );
      return response;
    } catch (error) {
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  async deleteProduct(@Param('id') id: string) {
    try {
      const response = await firstValueFrom(
        this.productsClient.send<Product>({ cmd: 'remove-product' }, { id }),
      );
      return response;
    } catch (error) {
      throw new RpcException(error);
    }
  }
}
