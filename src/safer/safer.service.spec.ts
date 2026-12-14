import { Test, TestingModule } from '@nestjs/testing';
import { SaferService } from './safer.service.js';

describe('SaferService', () => {
  let service: SaferService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SaferService],
    }).compile();

    service = module.get<SaferService>(SaferService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
