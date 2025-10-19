import { Controller, Get } from '@nestjs/common';
import { ControlPlaneService } from './control-plane.service';

@Controller()
export class ControlPlaneController {
  constructor(private readonly controlPlaneService: ControlPlaneService) {}

  @Get()
  getHello(): string {
    return this.controlPlaneService.getHello();
  }
}
