import { Controller, Get } from '@nestjs/common';
import { SaferService } from './safer.service.js';

@Controller('safer')
export class SaferController {
  constructor(private readonly safer: SaferService) {}
  @Get() 
  findAll() {
    return this.safer.findAll();
  }
}
