import { Injectable } from '@nestjs/common';

@Injectable()
export class ControlPlaneService {
  getHello(): string {
    return 'Hello World!';
  }
}
