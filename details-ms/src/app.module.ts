import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { envs } from './config/envs';
import {
  OrderDetails,
  OrderDetailsSchema,
} from './schema/order-details.schema';
import { DetailsModule } from './details/details.module';

@Module({
  imports: [
    MongooseModule.forRoot(envs.databaseUrl),
    MongooseModule.forFeature([
      { name: OrderDetails.name, schema: OrderDetailsSchema },
    ]),
    DetailsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
