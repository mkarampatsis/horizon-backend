// import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { GoogleLoginDto } from './dto/google-login.dto.js';
// import { GoogleAuthGuard } from './guards/google-auth.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService, private readonly config: ConfigService) {}

  @Post('register') 
  register(@Body() dto: RegisterDto) { 
    return this.auth.register(dto); 
  }
  
  @Post('login') 
  login(@Body() dto: {credentials: LoginDto}) { 
    return this.auth.login(dto.credentials.email, dto.credentials.password); 
  }
  // @Post('forgot-username') forgotUsername(@Body() dto: ForgotPasswordDto) { return this.auth.requestUsername(dto.email); }
  @Post('forgot-password') forgotPassword(@Body() dto: ForgotPasswordDto) { return this.auth.forgotPassword(dto.email); }
  @Post('reset-password') resetPassword(@Body() dto: ResetPasswordDto) { return this.auth.resetPassword(dto.token, dto.newPassword); }

  @Post('google') @HttpCode(HttpStatus.OK)
  googleLogin(@Body() dto: GoogleLoginDto) { 
    return this.auth.googleLogin(dto.token); 
  }

  // @Get('google/callback') @UseGuards(GoogleAuthGuard)
  // async googleCallback(@Req() req: Request & { user: any }, @Res() res: Response) {
  //   const result = await this.auth.googleLogin(req.user);
  //   const frontend = this.config.get<string>('FRONTEND_URL') || 'http://localhost:5173';
  //   return res.redirect(`${frontend}/auth/callback?access_token=${encodeURIComponent(result.accessToken)}`);
  // }
}
