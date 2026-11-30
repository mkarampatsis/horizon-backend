import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import type { JwtModuleOptions } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { EmailService } from './email.service.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';
import { GoogleStrategy } from './strategies/google.strategy.js';
import { RolesGuard } from './guards/roles.guard.js';

@Module({
  imports: [UsersModule, PassportModule.register({ session: false }), JwtModule.registerAsync({
    inject: [ConfigService],
    useFactory: (config: ConfigService) => ({
      secret: config.getOrThrow<string>('JWT_SECRET'),
      signOptions: {
        expiresIn: (config.get<string>('JWT_EXPIRES_IN') || '15m') as NonNullable<JwtModuleOptions['signOptions']>['expiresIn'],
      },
    }),
  })],  
  controllers: [AuthController],
  providers: [AuthService, EmailService, JwtStrategy, GoogleStrategy, RolesGuard],
})
export class AuthModule {}
