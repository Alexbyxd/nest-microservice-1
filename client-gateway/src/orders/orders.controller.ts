import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Inject,
  Query,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { DETAILS_SERVICE, ORDERS_SERVICE } from 'src/config/services';
import { CreateOrderDto, UpdateOrderDto } from './dto';
import { PaginationDto } from 'src/common';
import { lastValueFrom } from 'rxjs';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(ORDERS_SERVICE) private readonly ordersService: ClientProxy,
    @Inject(DETAILS_SERVICE) private readonly detailsService: ClientProxy,
  ) {}

  @Post()
  async create(@Body() createOrderDto: CreateOrderDto) {
    const { products, ...orderData } = createOrderDto;
    const resultOrder = await lastValueFrom(
      this.ordersService.send('createOrder', orderData),
    );
    this.detailsService.emit('createDetail', {
      orderId: resultOrder.id,
      products: products,
    });
    return {
      order: resultOrder,
      message: 'Los detalles de la orden se están creando en segundo plano',
    };
  }

  @Get()
  async findAll(@Query() paginationDto: PaginationDto) {
    const allOrders = await lastValueFrom(
      this.ordersService.send('findAllOrders', paginationDto),
    );
    const idOrders = allOrders.orders.map((order: any) => order.id);
    const allDetails = await lastValueFrom(
      this.detailsService.send('findAllDetailsOrders', { idOrders }),
    );
    const ordersWithDetails = allOrders.orders.map((order) => {
      return {
        ...order,
        details: allDetails.find((detail) => detail.orderId === order.id),
      };
    });
    return { ...allOrders, orders: ordersWithDetails };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const order = await lastValueFrom(
      this.ordersService.send('findOneOrder', { id }),
    );
    const details = await lastValueFrom(
      this.detailsService.send('findAllDetails', { id }),
    );
    return { order, details };
  }

  @Patch(':id')
  changeOrderStatus(
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return this.ordersService.send('changeOrderStatus', {
      id,
      ...updateOrderDto,
    });
  }
}
