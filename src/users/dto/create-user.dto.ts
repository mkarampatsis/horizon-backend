import { IsEmail, IsEnum, IsOptional, IsString, Matches, MinLength } from 'class-validator';
import { UserRole } from '../user.schema.js';

export class CreateUserDto {
  @IsString() @MinLength(2) name: string;
  @IsEmail() email: string;
  @IsString() @Matches(/^[a-zA-Z0-9_.-]{3,30}$/) username: string;
  @IsOptional() @IsString() @MinLength(12) password?: string;
  @IsOptional() @IsEnum(UserRole) role?: UserRole;
}
