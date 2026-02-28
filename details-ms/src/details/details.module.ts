import { Module } from '@nestjs/common';
import { DetailsService } from './details.service';
import { DetailsController } from './details.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  OrderDetails,
  OrderDetailsSchema,
} from 'src/schema/order-details.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: OrderDetails.name, schema: OrderDetailsSchema },
    ]),
  ],
  controllers: [DetailsController],
  providers: [DetailsService],
})
export class DetailsModule {}
