import { Controller, Post, Body, Get, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { AddToKartDTO } from 'src/dto/add-to-cart.dto';
import { UsersGuard } from 'src/common/guards/user.guard';

@Controller('user')
@UseGuards(JwtAuthGuard, UsersGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Post('cart')
  @UseGuards(JwtAuthGuard)
  async addToCart(@Request() req, @Body() product: AddToKartDTO) {
    const { userId } = req;
    return this.usersService.addToCart(userId, product);
  }

  @Get('cart')
  getUserCart(@Request() req) {
    const { userId } = req;
    return this.usersService.getUserCart(userId);
  }
}
