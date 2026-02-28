import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type OrderDetailsDocument = OrderDetails & Document;

@Schema()
export class OrderDetails {
  @Prop({ required: true })
  orderId: string;

  @Prop({ type: [Object], required: true })
  products: any[];
}

export const OrderDetailsSchema = SchemaFactory.createForClass(OrderDetails);
