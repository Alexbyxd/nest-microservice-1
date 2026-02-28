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
    const resultDetails = await lastValueFrom(
      this.detailsService.send('createDetail', {
        orderId: resultOrder.id,
        products: products,
      }),
    );
    return {
      order: resultOrder,
      details: resultDetails,
    };
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.ordersService.send('findAllOrders', paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.send('findOneOrder', { id });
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
