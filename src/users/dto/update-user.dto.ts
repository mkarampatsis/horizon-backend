import { IsEmail, IsEnum, IsOptional, IsString, Matches, MinLength } from 'class-validator';
import { UserRole } from '../user.schema.js';

export class UpdateUserDto {
  @IsOptional() @IsString() @MinLength(2) name?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() @Matches(/^[a-zA-Z0-9_.-]{3,30}$/) username?: string;
  @IsOptional() @IsEnum(UserRole) role?: UserRole;
}
