import { IsEmail, IsEnum, IsOptional, IsString, Matches, MinLength } from 'class-validator';
import { UserRole } from '../user.schema.js';

export class UpdateUserDto {
  @IsOptional() @IsString() @MinLength(4) firstname: string;
  @IsOptional()@IsString() @MinLength(4) lastname: string;
  @IsOptional() @IsEnum(UserRole) role?: UserRole;
}