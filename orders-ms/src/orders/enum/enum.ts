import { OrderStatus } from 'src/generated/prisma/enums';

export const OrderStatusList = {
  PENDING: OrderStatus.PENDING,
  DELIVERED: OrderStatus.DELIVERED,
  CANCELLED: OrderStatus.CANCELLED,
};
