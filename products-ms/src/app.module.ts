import { Logger, Module, OnModuleInit } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { PrismaService } from './prisma.service';

@Module({
  imports: [ProductsModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly prisma: PrismaService) {}
  private readonly logger = new Logger('Database');
  async onModuleInit() {
    await this.prisma.$connect();
    this.logger.log('Conectado a la base de datos');
  }
}
