import { Controller, Get, Param } from '@nestjs/common';
import { SaferService } from './safer.service.js';

@Controller('safer')
export class SaferController {
  
  constructor(private readonly safer: SaferService) {}
  
  // Get DropDown Menu 
  @Get('menu') 
  getDropDownMenu() {
    return this.safer.getDropDownMenu();
  }

  // Get All Site Information
  @Get('site') 
  getAllSiteInformation() {
    return this.safer.getAllSiteInformation();
  }
  
  // Get Site Information by Country and Site
  @Get('country/:country/site/:site') 
  getSiteInformation(
    @Param('country') country: string,
    @Param('site') site: string,
  ) {
    return this.safer.getSiteInformation(country, site);
  }

  // Get Hazard Information by Site and Hazard
  @Get('site/:site/hazard/:hazard') 
  getHazardInformation(
    @Param('site') site: string,
    @Param('hazard') hazard: string,
  ) {
    return this.safer.getHazardInformation(site, hazard);
  }

  // Get All Critical Points
  @Get('critical-points') 
  getAllCriticalPoints() {
    return this.safer.getAllCriticalPoints();
  }
  
}
