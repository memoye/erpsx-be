import { NestFactory } from '@nestjs/core';
import { ControlPlaneModule } from './control-plane.module';

async function bootstrap() {
  const app = await NestFactory.create(ControlPlaneModule);
  await app.listen(process.env.port ?? 3000);
}

void bootstrap();
