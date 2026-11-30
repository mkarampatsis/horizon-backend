import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../users/user.schema.js';
export const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);
