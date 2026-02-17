import type { ApiResponse } from 'src/types/admin';
import type { User, Role } from 'src/types/admin';

export type UsersApiResponse = ApiResponse<User[]>;
export type UserApiResponse = ApiResponse<User>;
export type RolesApiResponse = ApiResponse<Role[]>;

export interface UserFormValues {
  id: string;
  displayName: string;
  email: string;
  phoneNumber: string;
  password: string;
  roleId: string;
  status: 'active' | 'blocked';
}
