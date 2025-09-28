import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsOptional,
  IsArray,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';

class ImageDto {
  @IsString()
  @IsNotEmpty()
  url: string;
}

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  price: number;

  @IsNumber()
  stock: number;

  @IsArray()
  @ArrayMinSize(1, { message: 'debe incluir almenos una categoria' })
  @IsString({ each: true, message: 'cada elemnto debe de ser un string' })
  categories: string[];

  @IsArray()
  @ArrayMinSize(2, { message: 'Debe incluir al menos 2 imagenese' })
  @ValidateNested({ each: true })
  @Type(() => ImageDto)
  @IsOptional()
  images: ImageDto[];
}
