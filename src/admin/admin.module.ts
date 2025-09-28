import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AdminServices } from './admin.services';
import { AdminController } from './admin.controller';
import { ProductsModule } from 'src/products/products.module';
@Module({
  imports: [ProductsModule],
  controllers: [AdminController],
  providers: [AdminServices, PrismaService],
  exports: [AdminServices],
})
export class AdminModule {}
