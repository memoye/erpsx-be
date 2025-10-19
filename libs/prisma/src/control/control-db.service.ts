import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient as ControlClient } from 'libs/prisma/generated/control-client';

@Injectable()
export class ControlDbService extends ControlClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
