import { IsEmail, IsEnum, IsOptional, IsString, Matches, MinLength } from 'class-validator';
import { UserRole } from '../user.schema.js';

export class CreateUserDto {
  @IsEmail() email: string;
  @IsString() @MinLength(4) firstname: string;
  @IsString() @MinLength(4) lastname: string;
  // @IsString() @Matches(/^[a-zA-Z0-9_.-]{3,30}$/) username: string;
  @IsOptional() @IsString() @MinLength(6) password: string;
  @IsOptional() @IsEnum(UserRole) role?: UserRole;
}