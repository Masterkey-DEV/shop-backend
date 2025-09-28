import { Exclude, Expose, Type } from 'class-transformer';

export class ImageDto {
  @Expose()
  url: string;
}

export class CategoryDto {
  @Expose()
  id: number;

  @Expose()
  name: string;
}

export class ProductResponeDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  price: number; // Prisma.Decimal → number

  @Expose()
  description: string;

  @Expose()
  stock: number;

  @Expose()
  @Type(() => ImageDto)
  images: ImageDto[];

  @Expose()
  @Type(() => CategoryDto)
  category: CategoryDto[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
