import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-google-oauth20';
import { AuthService } from '../auth.service.js';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(config: ConfigService, private readonly auth: AuthService) {
    super({ clientID: config.getOrThrow<string>('GOOGLE_CLIENT_ID'), clientSecret: config.getOrThrow<string>('GOOGLE_CLIENT_SECRET'), callbackURL: config.getOrThrow<string>('GOOGLE_CALLBACK_URL'), scope: ['email', 'profile'] });
  }
  async validate(_accessToken: string, _refreshToken: string, profile: Profile) {
    const email = profile.emails?.[0]?.value;
    if (!email) throw new Error('Google account did not provide an email address');
    return this.auth.validateGoogleUser({ googleId: profile.id, email, name: profile.displayName });
  }
}
