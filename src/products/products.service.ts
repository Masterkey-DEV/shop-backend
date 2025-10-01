import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProductDto } from '../dto/create-product.dto';
import { NotFoundException } from '@nestjs/common';
import { UpdateProductDto } from '../dto/update-product.dto';
import { BadRequestException } from '@nestjs/common';
import { InternalServerErrorException } from '@nestjs/common';
import { Prisma } from 'generated/prisma';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(product: CreateProductDto) {
    try {
      return await this.prisma.product.create({
        data: {
          name: product.name,
          description: product.description,
          price: product.price,
          stock: product.stock,
          category: {
            connectOrCreate: product.categories.map((cat) => ({
              where: { name: cat },
              create: { name: cat },
            })),
          },
          images: {
            create: product.images.map((img) => ({ url: img.url })),
          },
        },
        include: { category: true, images: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientValidationError) {
        throw new BadRequestException(
          'Datos inválidos para crear el producto. Revisa los tipos y valores.',
        );
      }
      throw error; // Para errores no esperados, que caigan como 500
    }
  }

  async findOne(id: number) {
    try {
      const product = await this.prisma.product.findUnique({
        where: { id },
        include: {
          images: true,
          category: true,
        },
      });
      if (!product) {
        throw new NotFoundException('el producto solicitado no existe');
      }
      return product;
    } catch (e) {
      if (e instanceof NotFoundException) {
        return e;
      } else if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === 'P2025') {
          throw new NotFoundException(
            'el producto solicitado ya no se encuentra disponible',
          );
        }
      }
      throw new InternalServerErrorException(
        `error al buscar el producto con id ${id}`,
      );
    }
  }

  async searchProducts({
    search,
    searchCategory,
    minPrice,
    maxPrice,
  }: {
    search?: string;
    searchCategory?: string;
    minPrice?: number;
    maxPrice?: number;
  }) {
    return await this.prisma.product.findMany({
      where: {
        AND: [
          search
            ? {
                name: {
                  contains: search.toLowerCase(),
                },
              }
            : {},

          searchCategory
            ? {
                category: {
                  some: {
                    name: {
                      contains: searchCategory,
                    },
                  },
                },
              }
            : {},
          minPrice
            ? {
                price: {
                  gte: minPrice,
                },
              }
            : {},
          maxPrice
            ? {
                price: {
                  lte: maxPrice,
                },
              }
            : {},
        ],
      },
      include: {
        images: true,
      },
      omit: {
        createdAt: true,
        updatedAt: true,
        description: true,
      },
    });
  }

  async update(update: UpdateProductDto) {
    const { id, images, categories, ...res } = update;
    try {
      const newProductData: Prisma.ProductUpdateInput = {
        ...res,
        updatedAt: new Date(),
        ...(images && {
          images: {
            deleteMany: {},
            create: images.map((img) => ({
              url: img.url,
            })),
          },
        }),
        ...(categories && {
          category: {
            deleteMany: {},
            create: categories.map((cat) => ({
              name: cat,
            })),
          },
        }),
      };

      return await this.prisma.product.update({
        where: { id },
        data: newProductData,
      });
    } catch (e) {
      console.error(e);
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code == 'P2025') {
          throw new NotFoundException(
            `el producto a actualizar con el id ${update.id} no existe`,
          );
        }
      }
      throw new InternalServerErrorException(
        'no se pudo actualizar el prdoucto',
      );
    }
  }

  async delete(id) {
    try {
      const deleted = await this.prisma.product.delete({ where: { id } });
      return deleted;
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === 'P2025') {
          throw new NotFoundException(`el producto con el ${id} no existe`);
        }
      }
      throw new InternalServerErrorException('error al eliminar el producto');
    }
  }

  async createCategory(categoryName) {
    const newCategory = await this.prisma.category.create({
      data: {
        name: categoryName,
      },
    });
  }
}
