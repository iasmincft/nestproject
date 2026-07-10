import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client';
import { PrismaPg } from 'node_modules/@prisma/adapter-pg/dist/index.mjs';

@Injectable()
export class PrismaService extends PrismaClient {

  constructor(){
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
    super({ adapter })
  }

}
