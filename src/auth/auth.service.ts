import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes, createHash } from 'crypto';
import { OAuth2Client } from 'google-auth-library';
import type { TokenPayload } from 'google-auth-library';
import { UsersService } from '../users/users.service.js';
// import { UserDocument, UserRole } from '../users/user.schema.js'
import { UserDocument } from '../users/user.schema.js';
import { RegisterDto } from './dto/register.dto.js';
import { EmailService } from './email.service.js';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name, { timestamp: true });

  private readonly googleClient = new OAuth2Client();

  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly email: EmailService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const user = await this.users.create(dto);
    const message = 'User created succesfuly';
    return this.issueToken(user, message);
  }

  async login(email: string, password: string) {
    this.logger.log('User login', { email: email, password: password });
    const user = await this.users.findByEmail(email, true);
    if (
      !user?.passwordHash ||
      !(await bcrypt.compare(password, user.passwordHash))
    )
      throw new UnauthorizedException('Invalid email or password');
    const message = 'User logged in succesfuly';
    return this.issueToken(user, message);
  }

  async googleLogin(idToken: string) {
    let payload: TokenPayload | undefined;
    try {
      const ticket = await this.googleClient.verifyIdToken({
        idToken,
        audience: this.config.getOrThrow<string>('GOOGLE_CLIENT_ID'),
      });
      payload = ticket.getPayload();
    } catch {
      throw new UnauthorizedException('Invalid Google ID token');
    }

    if (!payload?.sub || !payload.email || payload.email_verified !== true) {
      throw new UnauthorizedException('Google account email is not verified');
    }

    const byGoogle = await this.users.findByGoogleId(payload.sub);
    const message = 'User logged in succesfuly';

    if (byGoogle) return this.issueToken(byGoogle, message);

    const byEmail = await this.users.findByEmail(payload.email);
    if (byEmail) {
      byEmail.firstname = payload.given_name || byEmail.firstname;
      byEmail.lastname = payload.family_name || byEmail.lastname;
      // byEmail.googleId = payload.sub;
      return this.issueToken(await byEmail.save(), message);
    }

    const base =
      payload.email
        .split('@')[0]
        .toLowerCase()
        .replace(/[^a-z0-9_.-]/g, '')
        .slice(0, 24) || 'user';
    let username = base;
    for (let suffix = 1; await this.users.findByUsername(username); suffix++)
      username = `${base.slice(0, 25)}${suffix}`;
    const user = await this.users.create({
      // name: payload.name || base,
      email: payload.email,
      firstname: payload.given_name || '',
      lastname: payload.family_name || ''
      // username,
      ,
      password: ''
    });
    // user.googleId = payload.sub;
    return this.issueToken(await user.save(), '');
  }

  async requestUsername(email: string) {
    const user = await this.users.findByEmail(email);
    // Same response whether or not the address exists, to prevent account discovery.
    if (user)
      await this.email.send(
        user.email,
        'Your username',
        `Your fullname is: ${user.firstname} ${user.lastname}`,
      );
    return {
      message:
        'If an account exists for that email, its username has been sent.',
    };
  }

  // async validateGoogleUser(profile: { googleId: string; email: string; name: string }) {
  //   const byGoogle = await this.users.findByGoogleId(profile.googleId);
  //   if (byGoogle) return byGoogle;
  //   const byEmail = await this.users.findByEmail(profile.email);
  //   if (byEmail) {
  //     // byEmail.googleId = profile.googleId;
  //     return byEmail.save();
  //   }
  //   const base = profile.email.split('@')[0].toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 24) || 'user';
  //   let username = base;
  //   for (let suffix = 1; await this.users.findByUsername(username); suffix++) username = `${base.slice(0, 25)}${suffix}`;
  //   return this.users.create({ firstname: profile.name, lastname: profile.name, email:profile.email, password: '' });
  // }

  // async googleLogin(user: UserDocument) {
  //   const message = "User logged in succesfuly"
  //   return this.issueToken(user, message);
  // }

  // async requestUsername(email: string) {
  //   const user = await this.users.findByEmail(email);
  //   // Same response whether or not the address exists, to prevent account discovery.
  //   if (user) await this.email.send(user.email, 'Your username', `Your username is: ${user.username}`);
  //   return { message: 'If an account exists for that email, its username has been sent.' };
  // }

  async forgotPassword(email: string) {
    const user = await this.users.findByEmail(email, true);
    if (user) {
      const token = randomBytes(32).toString('hex');
      user.passwordResetTokenHash = this.hashToken(token);
      user.passwordResetExpiresAt = new Date(Date.now() + 30 * 60 * 1000);
      await user.save();
      const link = `${this.config.get<string>('FRONTEND_URL')}/reset-password?token=${token}`;
      await this.email.send(
        user.email,
        'Reset your password',
        `Use this link within 30 minutes to reset your password: ${link}`,
      );
    }
    return {
      message:
        'If an account exists for that email, a password reset link has been sent.',
    };
  }

  async resetPassword(token: string, newPassword: string) {
    const user = await this.users.findByPasswordResetToken(
      this.hashToken(token),
    );
    if (!user)
      throw new UnauthorizedException('Reset token is invalid or expired');
    user.passwordHash = await bcrypt.hash(newPassword, 12);
    user.passwordResetTokenHash = undefined;
    user.passwordResetExpiresAt = undefined;
    await user.save();
    return { message: 'Password has been reset successfully.' };
  }

  private issueToken(user: UserDocument, message: string) {
    return {
      accessToken: this.jwt.sign({
        roles: user.roles,
        email: user.email,
        firstname: user.firstname,
        lastname: user.lastname,
      }),
      // tokenType: 'Bearer',
      // expiresIn: this.config.get<string>('JWT_EXPIRES_IN') || '15m',
      user: {
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        role: user.roles,
      },
      message: message,
    };
  }
  private hashToken(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }
}
