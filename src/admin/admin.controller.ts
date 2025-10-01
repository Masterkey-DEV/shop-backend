import {
  Controller,
  Post,
  Put,
  Delete,
  ParseIntPipe,
  Body,
  UseGuards,
  Param,
} from '@nestjs/common';
import { AdminServices } from './admin.services';
import { ProductService } from 'src/products/products.service';
import { CreateCategoryDTO } from '../dto/category.dto';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Role } from 'src/common/decorators/role.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Role('ADMIN')
@Controller('admin')
export class AdminController {
  constructor(
    private readonly adminServices: AdminServices,
    private readonly productServices: ProductService,
  ) {}

  @Post('category')
  async createCategory(category: CreateCategoryDTO) {
    return this.productServices.createCategory(category);
  }

  @Post('product')
  createProduct(@Body() dto: CreateProductDto) {
    return this.productServices.create(dto);
  }

  @Put('product')
  updateProduct(
    @Param(ParseIntPipe) id: number,
    @Body() update: UpdateProductDto,
  ) {
    return this.productServices.update(update);
  }

  @Delete('product/:id')
  deleteProduct(@Param('id', ParseIntPipe) id: number) {
    return this.productServices.delete(id);
  }
}
