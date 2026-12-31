import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;
export const UserRole = { 
  "USER" : {
    "role": 'user',
    "active": true,
    "description": 'user role'
  }, 
  "ADMIN" : {
    "role": 'admin',
    "active": true,
    "description": 'admin role'
  },  
} as const;

export type UserRoleName = (typeof UserRole)[keyof typeof UserRole]['role'];
export const USER_ROLE_NAMES = Object.values(UserRole).map((item) => item.role);

@Schema({ _id: false })
export class RoleItem {
  @Prop({ type: String, required: true, enum: USER_ROLE_NAMES })
  role: UserRoleName;

  @Prop({ type: Boolean, default: true })
  active: boolean;

  @Prop({ type: String, required: true })
  description: string;
}

export const RoleItemSchema = SchemaFactory.createForClass(RoleItem);

@Schema({
  timestamps: true,
  toJSON: {
    transform: (_doc, ret) => {
      const privateFields = new Set(['passwordHash', 'passwordResetTokenHash', 'passwordResetExpiresAt', '__v']);
      return Object.fromEntries(Object.entries(ret).filter(([key]) => !privateFields.has(key)));
    },
  },
})
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true, index: true })
  email: string;
  
  @Prop({ required: true, trim: true, minlength: 2, maxlength: 80 })
  firstname: string;

  @Prop({ required: true, trim: true, minlength: 2, maxlength: 80 })
  lastname: string;

  // @Prop({ required: true, unique: true, lowercase: true, trim: true, index: true })
  // username: string;

  @Prop({ select: false })
  password: string;

  @Prop({ select: false })
  passwordHash?: string;

  @Prop({
    type: [RoleItemSchema],
    default: [UserRole.USER],
  })
  roles: RoleItem[];

  // @Prop({ unique: true, sparse: true })
  // googleId?: string;

  @Prop({ select: false })
  passwordResetTokenHash?: string;

  @Prop({ select: false })
  passwordResetExpiresAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
