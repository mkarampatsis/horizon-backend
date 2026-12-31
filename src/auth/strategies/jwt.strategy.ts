import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserRoleName } from '../../users/user.schema.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({ jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), ignoreExpiration: false, secretOrKey: config.getOrThrow<string>('JWT_SECRET') });
  }
  validate(payload: {   
    sub: string; 
    roles: UserRoleName; 
    email: string 
    firstname: string;
    lastname:string;
  }) { 
    return { 
      id: payload.sub, 
      roles: payload.roles, 
      email: payload.email,
      firstname:payload.firstname,
      lastname: payload.lastname,
    }; }
}
