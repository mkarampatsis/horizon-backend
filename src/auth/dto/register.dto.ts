import { IsEmail, IsString, Matches, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail() email: string;
  @IsString() @MinLength(4) firstname: string;
  @IsString() @MinLength(4) lastname: string;
  // @IsString() @Matches(/^[a-zA-Z0-9_.-]{3,30}$/) username: string;
  @IsString() @MinLength(6) password: string;
}
