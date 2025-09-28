import { IsNumber, IsNotEmpty, Min } from 'class-validator';

export class AddToKartDTO {
  @IsNumber()
  @IsNotEmpty()
  productId: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  quantity: number;
}
