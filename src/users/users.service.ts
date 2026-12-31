import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User, UserDocument, UserRole } from './user.schema.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly users: Model<UserDocument>,
  ) {}

  // async create(dto: CreateUserDto, allowRole = false): Promise<UserDocument> {
  //   const { password, role, ...fields } = dto;
  //   const user = new this.users({
  //     ...fields,
  //     ...(password ? { passwordHash: await bcrypt.hash(password, 12) } : {}),
  //     role: allowRole && role ? role : UserRole.USER,
  //   });
  //   try {
  //     return await user.save();
  //   } catch (error) {
  //     this.handleDuplicate(error);
  //   }
  // }

  async create(dto: CreateUserDto, allowRole = false): Promise<UserDocument> {
    const { password, roles, ...fields } = dto;

    // Map allowed role strings (e.g. ['user', 'admin']) to full RoleItem objects
    const assignedRoles =
      allowRole && roles?.length
        ? roles.map((r) =>
            r === UserRole.ADMIN.role ? UserRole.ADMIN : UserRole.USER,
          )
        : [UserRole.USER];

    const user = new this.users({
      ...fields,
      ...(password ? { passwordHash: await bcrypt.hash(password, 12) } : {}),
      roles: assignedRoles,
    });

    try {
      return await user.save();
    } catch (error) {
      this.handleDuplicate(error);
    }
  }

  async findAll(page = 1, limit = 20) {
    const [items, total] = await Promise.all([
      this.users
        .find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .exec(),
      this.users.countDocuments(),
    ]);
    return { items, total, page, limit };
  }

  async findById(id: string) {
    const user = await this.users.findById(id).exec();
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByEmail(email: string, includeSecrets = false) {
    const query = this.users.findOne({ email: email.toLowerCase() });
    if (includeSecrets)
      query.select(
        '+passwordHash +passwordResetTokenHash +passwordResetExpiresAt',
      );
    return query.exec();
  }

  async findByUsername(username: string) {
    return this.users.findOne({ username: username.toLowerCase() }).exec();
  }
  async findByGoogleId(googleId: string) {
    return this.users.findOne({ googleId }).exec();
  }

  async findByPasswordResetToken(tokenHash: string) {
    return this.users
      .findOne({
        passwordResetTokenHash: tokenHash,
        passwordResetExpiresAt: { $gt: new Date() },
      })
      .select('+passwordResetTokenHash +passwordResetExpiresAt')
      .exec();
  }

  async update(id: string, dto: UpdateUserDto) {
    try {
      const user = await this.users
        .findByIdAndUpdate(
          id,
          { $set: dto },
          { new: true, runValidators: true },
        )
        .exec();
      if (!user) throw new NotFoundException('User not found');
      return user;
    } catch (error) {
      this.handleDuplicate(error);
    }
  }

  async remove(id: string) {
    const user = await this.users.findByIdAndDelete(id).exec();
    if (!user) throw new NotFoundException('User not found');
    return { deleted: true };
  }

  private handleDuplicate(error: any): never {
    if (error?.code === 11000)
      throw new ConflictException('Email is already in use');
    throw error;
  }
}
