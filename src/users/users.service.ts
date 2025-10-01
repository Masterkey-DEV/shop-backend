import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddToKartDTO } from 'src/dto/add-to-cart.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // Agregar producto al carrito
  async addToCart(userId: number, product: AddToKartDTO) {
    const { productId, quantity } = product;

    const existProduct = await this.prisma.product.findUnique({
      where: { id: productId },
    });

    if (!existProduct) {
      throw new NotFoundException('Producto actualmente no disponible');
    }

    try {
      const cart = await this.prisma.cart.upsert({
        where: { userId },
        update: {
          items: { create: { productId, quantity } },
        },
        create: {
          userId,
          items: { create: { productId, quantity } },
        },
      });

      return `El producto con id ${productId} ha sido agregado correctamente al carrito del usuario ${userId}`;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        'Error al guardar el producto en el carrito',
      );
    }
  }

  // Obtener carrito del usuario
  async getUserCart(userId: number) {
    try {
      const cart = await this.prisma.cart.findUnique({
        where: { userId },
        include: { items: true }, // Incluye los productos del carrito
      });

      return cart || { items: [] };
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        'Error al obtener el carrito del usuario',
      );
    }
  }
}
