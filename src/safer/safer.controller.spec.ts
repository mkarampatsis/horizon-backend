import { Test, TestingModule } from '@nestjs/testing';
import { SaferController } from './safer.controller.js';

describe('SaferController', () => {
  let controller: SaferController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SaferController],
    }).compile();

    controller = module.get<SaferController>(SaferController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
