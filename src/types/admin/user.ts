import type { Role } from './role';

export type RbacUserStatus = 'active' | 'blocked';

export interface User {
  id: string;
  displayName: string;
  email: string;
  phoneNumber?: string;
  /** For mock auth only; backend will hash */
  password?: string;
  confirmPassword?: string;
  roleId: Role['id'];
  status: RbacUserStatus;
  /** Future multi-branch support */
  branchIds?: string[];
  createdAt: string;
  updatedAt: string;
}
