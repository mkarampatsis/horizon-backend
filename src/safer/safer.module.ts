import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SaferController } from './safer.controller.js';
import { SaferService } from './safer.service.js';
import { SaferDropdownMenu, SaferDropdownMenuSchema } from './schemas/safer-dropdown-menu.schema.js';
import { SaferSiteInformation, SaferSiteInformationSchema } from './schemas/safer-site-information.schema.js';
import { SaferHazardInformation, SaferHazardInformationSchema } from './schemas/safer-hazard-information.schema.js';
import { SaferCriticalPoints, SaferCriticalPointsSchema } from './schemas/safer-critical-points.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SaferDropdownMenu.name, schema: SaferDropdownMenuSchema },
      { name: SaferSiteInformation.name, schema: SaferSiteInformationSchema },
      { name: SaferHazardInformation.name, schema: SaferHazardInformationSchema },
      { name: SaferCriticalPoints.name, schema:SaferCriticalPointsSchema }
    ]),    
  ],
  providers: [SaferService],
  controllers:[SaferController],
  exports:[SaferService, MongooseModule]
})
export class SaferModule {}
