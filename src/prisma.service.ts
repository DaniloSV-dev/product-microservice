import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaBetterSQLite3 } from '@prisma/adapter-better-sqlite3';
import { resolve } from 'node:path';
import { PrismaClient } from './generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private logger = new Logger('Prisma Service');
  constructor(configService: ConfigService) {
    const databaseUrl = configService.getOrThrow<string>('DATABASE_URL');
    const sqlitePath = databaseUrl.startsWith('file:')
      ? resolve(process.cwd(), 'prisma', databaseUrl.slice('file:'.length))
      : databaseUrl;

    const adapter = new PrismaBetterSQLite3({
      url: databaseUrl.startsWith('file:') ? `file:${sqlitePath}` : databaseUrl,
    });
    super({ adapter });
    this.logger.log('Database Connected');
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
