import { IsEmail, IsString, Matches, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString() @MinLength(2) name: string;
  @IsEmail() email: string;
  @IsString() @Matches(/^[a-zA-Z0-9_.-]{3,30}$/) username: string;
  @IsString() @MinLength(12) password: string;
}
