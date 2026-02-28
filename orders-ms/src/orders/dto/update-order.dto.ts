import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderDto } from './create-order.dto';
import { OrderStatus } from 'src/generated/prisma/enums';
import { IsEnum, IsString, IsUUID } from 'class-validator';

export class UpdateOrderDto extends PartialType(CreateOrderDto) {
  @IsUUID()
  id: string;

  @IsEnum(OrderStatus, {
    message: `El estado debe ser uno de estos: ${Object.values(OrderStatus).join(', ')}`,
  })
  @IsString()
  status: OrderStatus;
}
