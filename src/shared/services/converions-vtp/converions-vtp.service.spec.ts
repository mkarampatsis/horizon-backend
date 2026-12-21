import { Test, TestingModule } from '@nestjs/testing';
import { ConverionsVtpService } from './converions-vtp.service.js';

describe('ConverionsVtpService', () => {
  let service: ConverionsVtpService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConverionsVtpService],
    }).compile();

    service = module.get<ConverionsVtpService>(ConverionsVtpService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
