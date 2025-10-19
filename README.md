# ERP

## Project Structure

```bash
apps/
├── control-plane/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── tenants/
│   │   │   ├── tenants.controller.ts
│   │   │   ├── tenants.service.ts
│   │   │   └── tenants.repository.ts
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.service.ts
│   │   │   └── strategies/
│   │   │       ├── google.strategy.ts
│   │   │       ├── microsoft.strategy.ts
│   │   │       └── jwt.strategy.ts
│   │   ├── billing/
│   │   ├── users/
│   │   └── config/
│   │       └── control.config.ts
│   ├── test/
│   └── tsconfig.app.json
│
├── core/ # ------------------------- main ERP logic (per-tenant)
│   ├── src/
│   │   ├── main.ts
│   │   ├── core.module.ts
│   │   ├── hr/
│   │   │   ├── employees.controller.ts
│   │   │   ├── employees.service.ts
│   │   │   └── employees.repository.ts
│   │   ├── finance/
│   │   │   ├── invoices.controller.ts
│   │   │   ├── invoices.service.ts
│   │   │   └── invoices.repository.ts
│   │   ├── crm/
│   │   ├── inventory/
│   │   ├── config/
│   │   │   └── core.config.ts
│   │   └── middlewares/
│   │       ├── tenant-context.middleware.ts # --- detects tenant + attaches DB connection
│   └── tsconfig.app.json
│
├── worker/ # ------------------------ background jobs / schedulers
│   ├── src/
│   │   ├── main.ts
│   │   ├── worker.module.ts
│   │   ├── jobs/
│   │   │   ├── sync-zoho.job.ts
│   │   │   ├── sync-google.job.ts
│   │   │   ├── sync-microsoft.job.ts
│   │   │   └── send-report.job.ts
│   │   └── queues/
│   │       └── bullmq.config.ts
│   └── tsconfig.app.json
│
├── gateway/ # ------------------------ API Gateway / GraphQL / BFF
│   ├── src/
│   │   ├── main.ts
│   │   ├── gateway.module.ts
│   │   ├── routes/
│   │   │   ├── control-plane.proxy.ts
│   │   │   └── core.proxy.ts
│   │   └── middlewares/
│   │       └── auth-forward.middleware.ts
│   └── tsconfig.app.json
│
libs/
├── prisma/
│   ├── src/
│   │   ├── control-prisma.service.ts   # ---- control-plane DB connection
│   │   ├── tenant-prisma.service.ts    # ---- dynamic DB connection for each tenant
│   │   └── prisma.utils.ts
│   └── index.ts
│
├── tenant-context/
│   ├── src/
│   │   ├── tenant.decorator.ts
│   │   ├── tenant-context.service.ts
│   │   └── tenant.interceptor.ts
│   └── index.ts
│
├── auth/
│   ├── src/
│   │   ├── guards/
│   │   │   ├── jwt.guard.ts
│   │   │   └── roles.guard.ts
│   │   ├── strategies/
│   │   │   ├── jwt.strategy.ts
│   │   │   └── refresh.strategy.ts
│   │   ├── auth.module.ts
│   │   └── tokens.service.ts
│   └── index.ts
│
├── common/
│   ├── src/
│   │   ├── dto/
│   │   ├── exceptions/
│   │   ├── interceptors/
│   │   ├── pipes/
│   │   └── utils/
│   └── index.ts
│
├── integrations/
│   ├── src/
│   │   ├── google/
│   │   ├── microsoft/
│   │   ├── zoho/
│   │   └── webhooks/
│   └── index.ts
│
└── messaging/
    ├── src/
    │   ├── events/
    │   ├── kafka/
    │   ├── bullmq/
    │   └── event-bus.module.ts
    └── index.ts

nest-cli.json
package.json
tsconfig.json
```
