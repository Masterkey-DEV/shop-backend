import { Controller, Post, Get, Body, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { AddToKartDTO } from 'src/dto/add-to-cart.dto';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
@Controller('user')
@UseGuards(AuthGuard('jwt')) // Protege todas las rutas
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('cart')
  async addToCart(@Req() req, @Body() product: AddToKartDTO) {
    const { userId } = req.user;
    return this.usersService.addToCart(userId, product);
  }

  @Get('cart')
  async getUserCart(@Req() req) {
    const { userId } = req.user;
    return this.usersService.getUserCart(userId);
  }
}
