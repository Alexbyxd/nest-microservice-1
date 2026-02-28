import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderDto } from './create-order.dto';
import { IsEnum, IsString } from 'class-validator';
import { OrderStatus } from 'src/enum/enum';

export class UpdateOrderDto extends PartialType(CreateOrderDto) {
  @IsString()
  @IsEnum(OrderStatus, {
    message: `El estado debe ser uno de estos: ${Object.values(OrderStatus).join(', ')}`,
  })
  status: OrderStatus;
}
