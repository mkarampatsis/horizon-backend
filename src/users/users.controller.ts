import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersService } from './users.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from './user.schema.js';
import { ParseObjectIdPipe } from './parse-object-id.pipe.js';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('me') getMe(@Req() req: any) { return this.users.findById(req.user.id); }
  @Patch('me') updateMe(@Req() req: any, @Body() dto: UpdateUserDto) {
    // A regular user cannot change their own role.
    delete dto.roles;
    return this.users.update(req.user.id, dto);
  }

  @Get() @UseGuards(RolesGuard) @Roles(UserRole.ADMIN.role)
  findAll(@Query('page', new ParseIntPipe({ optional: true })) page = 1, @Query('limit', new ParseIntPipe({ optional: true })) limit = 20) {
    return this.users.findAll(Math.max(1, page), Math.min(100, Math.max(1, limit)));
  }

  @Post() @UseGuards(RolesGuard) @Roles(UserRole.ADMIN.role)
  create(@Body() dto: CreateUserDto) { 
    return this.users.create(dto, true); 
  }

  @Get(':id') @UseGuards(RolesGuard) @Roles(UserRole.ADMIN.role)
  findOne(@Param('id', ParseObjectIdPipe) id: string) { return this.users.findById(id); }

  @Patch(':id') @UseGuards(RolesGuard) @Roles(UserRole.ADMIN.role)
  update(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: UpdateUserDto) { return this.users.update(id, dto); }

  @Delete(':id') @UseGuards(RolesGuard) @Roles(UserRole.ADMIN.role)
  remove(@Param('id', ParseObjectIdPipe) id: string) { return this.users.remove(id); }
}
