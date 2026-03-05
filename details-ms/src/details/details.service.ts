import { Injectable } from '@nestjs/common';
import { CreateDetailDto } from './dto/create-detail.dto';
import { UpdateDetailDto } from './dto/update-detail.dto';
import { InjectModel } from '@nestjs/mongoose';
import { OrderDetails } from 'src/schema/order-details.schema';
import { Model } from 'mongoose';

@Injectable()
export class DetailsService {
  constructor(
    @InjectModel(OrderDetails.name)
    private orderDetailsModel: Model<OrderDetails>,
  ) {}
  async create(createDetailDto: CreateDetailDto) {
    const createdOrderDetails = await this.orderDetailsModel.create({
      orderId: createDetailDto.orderId,
      products: createDetailDto.products,
    });
    return createdOrderDetails;
  }

  async findAll(id: string) {
    const orderDetails = await this.orderDetailsModel.find({
      orderId: id,
    });
    return orderDetails;
  }

  async findAllDetails(idOrders: { idOrders: string[] }) {
    const orderDetails = await this.orderDetailsModel.find({
      orderId: { $in: idOrders.idOrders },
    });
    return orderDetails;
  }

  findOne(id: number) {
    return `This action returns a #${id} detail`;
  }

  update(id: number, updateDetailDto: UpdateDetailDto) {
    return `This action updates a #${id} detail`;
  }

  remove(id: number) {
    return `This action removes a #${id} detail`;
  }
}
