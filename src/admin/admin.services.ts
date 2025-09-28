import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AdminServices {
  constructor(private prisma: PrismaService) {}
}
