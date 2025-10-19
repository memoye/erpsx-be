import { Injectable, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient as TenantClient } from 'libs/prisma/generated/tenant-client';

@Injectable()
export class TenantDbService implements OnModuleDestroy {
  private readonly logger = new Logger(TenantDbService.name);
  private clients = new Map<string, TenantClient>();

  /**
   * Get a Prisma client for the tenant.
   * Creates one if it doesn't exist.
   */
  getClient(tenantId: string, databaseUrl: string): TenantClient {
    if (!this.clients.has(tenantId)) {
      this.logger.log(`Creating Prisma client for tenant ${tenantId}`);

      const client = new TenantClient({
        datasources: { db: { url: databaseUrl } },
        log: ['error', 'warn'],
      });

      this.clients.set(tenantId, client);
    }

    return this.clients.get(tenantId)!;
  }

  /**
   * Disconnect all tenant clients when the module shuts down.
   */
  async onModuleDestroy() {
    for (const [tenantId, client] of this.clients.entries()) {
      this.logger.log(`Disconnecting client for tenant ${tenantId}`);
      await client.$disconnect();
    }
  }
}
