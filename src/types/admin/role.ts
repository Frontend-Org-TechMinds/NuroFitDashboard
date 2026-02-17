import type { PermissionKey } from './permission';

export type RbacRoleId =
  | 'admin'
  | 'reception'
  | 'specialist_doctor'
  | 'schedule_coordinator'
  | 'hr_accounts'
  | 'restaurant';

export interface Role {
  id: RbacRoleId | string;
  name: string;
  description?: string;
  permissionKeys: PermissionKey[];
  createdAt: string;
  updatedAt: string;
}
