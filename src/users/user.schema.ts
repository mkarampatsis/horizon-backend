import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;
export enum UserRole { USER = 'user', ADMIN = 'admin' }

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

  @Prop({ default: UserRole.USER, enum: UserRole })
  role: UserRole;

  // @Prop({ unique: true, sparse: true })
  // googleId?: string;

  @Prop({ select: false })
  passwordResetTokenHash?: string;

  @Prop({ select: false })
  passwordResetExpiresAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
