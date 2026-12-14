import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SaferDropdownMenu, SaferDropdownMenuSchema } from './schemas/safer-dropdown-menu.schema.js';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SaferDropdownMenu.name, schema: SaferDropdownMenuSchema },
    ])
  ]
})
export class SaferModule {}
