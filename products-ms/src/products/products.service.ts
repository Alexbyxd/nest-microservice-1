import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from 'src/prisma.service';
import { PaginationDto } from 'src/common';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    try {
      const product = await this.prisma.product.create({
        data: createProductDto,
      });
      return product;
    } catch (error) {
      console.log(error);
      throw new RpcException({
        message: 'Error al crear el producto',
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }

  async findAll(paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;

    const totalPage = await this.prisma.product.count({
      where: { available: true },
    });
    const lastPage = Math.ceil(totalPage / limit);
    const products = await this.prisma.product.findMany({
      take: limit,
      skip: (page - 1) * limit,
      where: { available: true },
    });

    return {
      products,
      meta: {
        total: totalPage,
        page: page,
        limit: limit,
        lastPage: lastPage,
      },
    };
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id, available: true },
    });
    if (!product) {
      throw new RpcException({
        message: 'Producto con el id ' + id + ' no encontrado',
        status: HttpStatus.BAD_REQUEST,
      });
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id: _, ...data } = updateProductDto;
    await this.findOne(id);

    try {
      const result = await this.prisma.product.update({
        where: { id },
        data: data,
      });
      return result;
    } catch (error) {
      console.log(error);
      throw new RpcException({
        message: 'Error al actualizar el producto',
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    try {
      const product = await this.prisma.product.update({
        where: { id },
        data: { available: false },
      });
      return product;
    } catch (error) {
      console.log(error);
      throw new RpcException({
        message: 'Error al eliminar el producto',
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }
}
