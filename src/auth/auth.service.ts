import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from '../dto/login-user.dto';
import { CreateUserDto } from '../dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(dto: LoginUserDto) {
    if (!dto.userName || !dto.password) {
      throw new BadRequestException(
        'nombre de usuario o contraseña incorrectos',
      );
    }
    try {
      const user = await this.prisma.user.findUnique({
        where: { userName: dto.userName },
      });

      if (!user) {
        throw new UnauthorizedException(
          'Credenciales incorrectas usuario no encontrado',
        );
      }

      const isMatch = await bcrypt.compare(dto.password, user.password);
      if (!isMatch) {
        throw new UnauthorizedException('Credenciales incorrectas');
      }

      const payload = { userId: user.id, email: user.email, role: user.role };
      const token = await this.jwtService.signAsync(payload);

      return {
        access_token: token,
        user: {
          userId: user.id,
          userName: user.userName,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          verified: user.isVerified,
        },
      };
    } catch (error) {
      if (
        error instanceof UnauthorizedException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      console.log(error);
      throw new InternalServerErrorException('Error en el proceso de login');
    }
  }

  async register(createUserDto: CreateUserDto) {
    try {
      const { email, userName, password, firstName, lastName } = createUserDto;

      if (!email || !userName) {
        throw new BadRequestException('campos requeridos');
      }
      const existingUser = await this.prisma.user.findFirst({
        where: {
          OR: [{ email }, { userName }],
        },
      });

      if (existingUser) {
        throw new BadRequestException('usuario o email en uso');
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await this.prisma.user.create({
        data: {
          email,
          userName,
          password: hashedPassword,
          firstName,
          lastName,
        },
      });
      return await this.prisma.user.findUnique({
        where: {
          userName: userName,
        },
        omit: {
          role: true,
          id: true,
          isVerified: true,
          password: true,
          updatedAt: true,
          createdAt: true,
        },
      });
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException('Error en el registro de usuario');
    }
  }
}
