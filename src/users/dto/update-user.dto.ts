import { IsArray, IsEmail, IsEnum, IsIn, IsOptional, IsString, Matches, MinLength } from 'class-validator';
import { UserRole } from '../user.schema.js';
import { UserRoleName, USER_ROLE_NAMES } from '../user.schema.js';

export class UpdateUserDto {
  @IsOptional() @IsString() @MinLength(4) firstname: string;
  @IsOptional()@IsString() @MinLength(4) lastname: string;
  @IsOptional() @IsArray() @IsIn(USER_ROLE_NAMES, { each: true }) roles?: UserRoleName[];
}