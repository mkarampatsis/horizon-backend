import { Controller, Get, Param } from '@nestjs/common';
import { SaferService } from './safer.service.js';

@Controller('safer')
export class SaferController {
  
  constructor(private readonly safer: SaferService) {}
  
  @Get() 
  getDropDownMenu() {
    return this.safer.getDropDownMenu();
  }

  @Get('country/:country/site/:site') 
  getSiteInformation(
    @Param('country') country: string,
    @Param('site') site: string,
  ) {
    return this.safer.getSiteInformation(country, site);
  }



}
