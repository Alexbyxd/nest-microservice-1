import { HttpStatus, Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { PrismaService } from 'src/prisma.service';
import { CreateOrderDto, UpdateOrderDto } from './dto';
import { PaginationDto } from 'src/common/pagination.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createOrderDto: CreateOrderDto) {
    try {
      const order = await this.prisma.order.create({
        data: createOrderDto,
      });
      return order;
    } catch (error) {
      console.log(error);
      throw new RpcException({
        message: 'Error al crear el pedido',
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }

  async findAll(paginationDto: PaginationDto) {
    try {
      const { page = 1, limit = 10 } = paginationDto;
      const whereFilters = {
        status: paginationDto.status,
      };
      const totalPage = await this.prisma.order.count({
        where: whereFilters,
      });
      const lastPage = Math.ceil(totalPage / limit);
      const orders = await this.prisma.order.findMany({
        take: limit,
        skip: (page - 1) * limit,
        where: whereFilters,
      });
      return {
        orders,
        meta: {
          totalPage,
          page,
          limit,
          lastPage,
        },
      };
    } catch (error) {
      console.log(error);
      throw new RpcException({
        message: 'Error al obtener los pedidos',
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }

  async findOne(id: string) {
    try {
      const order = await this.prisma.order.findUnique({
        where: {
          id,
        },
      });
      return order;
    } catch (error) {
      console.log(error);
      throw new RpcException({
        message: 'Error al obtener el pedido',
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }

  async changeOrderStatus(updateOrderDto: UpdateOrderDto) {
    try {
      const order = await this.prisma.order.update({
        where: {
          id: updateOrderDto.id,
        },
        data: {
          status: updateOrderDto.status,
        },
      });
      return order;
    } catch (error) {
      console.log(error);
      throw new RpcException({
        message: 'Error al actualizar el pedido',
        status: HttpStatus.BAD_REQUEST,
      });
    }
  }
}
