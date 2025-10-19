import { Test, TestingModule } from '@nestjs/testing';
import { ControlPlaneController } from './control-plane.controller';
import { ControlPlaneService } from './control-plane.service';

describe('ControlPlaneController', () => {
  let controlPlaneController: ControlPlaneController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ControlPlaneController],
      providers: [ControlPlaneService],
    }).compile();

    controlPlaneController = app.get<ControlPlaneController>(ControlPlaneController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(controlPlaneController.getHello()).toBe('Hello World!');
    });
  });
});
