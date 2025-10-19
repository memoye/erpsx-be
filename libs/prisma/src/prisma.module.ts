import { Global, Module } from '@nestjs/common';
import { ControlDbService } from './control/control-db.service';

@Global()
@Module({
  providers: [ControlDbService],
  exports: [ControlDbService],
})
export class PrismaModule {}
