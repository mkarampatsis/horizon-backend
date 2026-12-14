import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SaferController } from './safer.controller.js';
import { SaferService } from './safer.service.js';
import { SaferDropdownMenu, SaferDropdownMenuSchema } from './schemas/safer-dropdown-menu.schema.js';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SaferDropdownMenu.name, schema: SaferDropdownMenuSchema },
    ]),    
  ],
  providers: [SaferService],
  controllers:[SaferController],
  exports:[SaferService, MongooseModule]
})
export class SaferModule {
  constructor(){
    // console.log("SAFER")
  }
}
