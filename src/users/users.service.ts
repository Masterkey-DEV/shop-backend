import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { AddToKartDTO } from 'src/dto/add-to-cart.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async addToCart(userId, product: AddToKartDTO) {
    try {
      const { productId, quantity } = product;
      const existProduct = await this.prisma.product.findUnique({
        where: { id: productId },
      });
      if (!existProduct) {
        throw new NotFoundException('producto actualmente no disponible');
      }
      this.prisma.cart.create({
        data: { userId, items: { create: { productId, quantity } } },
      });
      return `el producto con el id ${productId} ah sido agregado corectamente al carrito de ${userId}`;
    } catch (error) {
      if (error instanceof NotFoundException) {
        return error;
      }
      throw new InternalServerErrorException('error al guardar el producto');
    }
  }

  async getUserCart(userId) {
    try {
      return await this.prisma.cart.findMany({ where: { userId } });
    } catch (error) {
      console.log(userId);
      console.log(error);
      throw new InternalServerErrorException(
        'error al obtener el carro de productos',
      );
    }
  }
}
