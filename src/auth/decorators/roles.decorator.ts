import { SetMetadata } from '@nestjs/common';
import { UserRoleName } from '../../users/user.schema.js';
export const Roles = (...roles: UserRoleName[]) => SetMetadata('roles', roles);
