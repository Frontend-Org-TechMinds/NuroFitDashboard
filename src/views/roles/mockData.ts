import type { Role } from 'src/types/admin';
import type { PermissionDefinition } from 'src/types/admin';
import type { PermissionsApiResponse, RolesApiResponse } from './types';

const nowIso = () => new Date().toISOString();

const allPermissionKeys = [
  'users.read', 'users.create', 'users.update', 'users.delete', 'users.block',
  'roles.read', 'roles.create', 'roles.update', 'roles.delete',
  'permissions.read',
  'patients.read', 'patients.create', 'patients.update', 'patients.delete',
  'sessions.read', 'sessions.manage',
  'schedule.read', 'schedule.manage',
  'finance.read', 'finance.manage',
  'hr.read', 'hr.manage',
  'inventory.read', 'inventory.manage',
  'complaints.read', 'complaints.manage',
];

function mk(
  id: Role['id'],
  name: string,
  permissionKeys: string[],
  description?: string
): Role {
  const t = nowIso();
  return {
    id,
    name,
    description,
    permissionKeys,
    createdAt: t,
    updatedAt: t,
  };
}

/** Mock roles list for development / fallback when API is unavailable */
export const mockRoles: Role[] = [
  mk('admin', 'Admin', [...allPermissionKeys], 'Full access to all modules and actions.'),
  mk('reception', 'Reception', ['patients.read', 'patients.create', 'patients.update', 'finance.read', 'finance.manage'], 'Reception staff access.'),
  mk('specialist_doctor', 'Specialist Doctor', ['patients.read', 'sessions.manage', 'schedule.read'], 'Doctor access.'),
  mk('schedule_coordinator', 'Schedule Coordinator', ['patients.read', 'schedule.read', 'schedule.manage'], 'Schedule management.'),
  mk('hr_accounts', 'HR & Accounts', ['patients.read', 'patients.create', 'patients.update', 'hr.read', 'hr.manage', 'finance.read', 'finance.manage'], 'HR and accounts.'),
  mk('restaurant', 'Restaurant', ['inventory.read', 'inventory.manage', 'finance.read'], 'Restaurant module.'),
];

/** Mock API response shape for roles (rolesRes) */
export const mockRolesRes: RolesApiResponse = {
  status: 200,
  msg: 'success',
  data: mockRoles,
};

/** Mock permissions list for role form when API is unavailable */
export const mockPermissions: PermissionDefinition[] = [
  { key: 'users.read', label: 'View users', module: 'users' },
  { key: 'users.create', label: 'Create users', module: 'users' },
  { key: 'users.update', label: 'Update users', module: 'users' },
  { key: 'users.delete', label: 'Delete users', module: 'users' },
  { key: 'users.block', label: 'Block/unblock users', module: 'users' },
  { key: 'roles.read', label: 'View roles', module: 'roles' },
  { key: 'roles.create', label: 'Create roles', module: 'roles' },
  { key: 'roles.update', label: 'Update roles', module: 'roles' },
  { key: 'roles.delete', label: 'Delete roles', module: 'roles' },
  { key: 'permissions.read', label: 'View permissions list', module: 'permissions' },
  { key: 'patients.read', label: 'View patients', module: 'patients' },
  { key: 'patients.create', label: 'Create patients', module: 'patients' },
  { key: 'patients.update', label: 'Update patients', module: 'patients' },
  { key: 'patients.delete', label: 'Delete patients', module: 'patients' },
  { key: 'sessions.read', label: 'View sessions', module: 'sessions' },
  { key: 'sessions.manage', label: 'Manage sessions', module: 'sessions' },
  { key: 'schedule.read', label: 'View schedule', module: 'schedule' },
  { key: 'schedule.manage', label: 'Manage schedule', module: 'schedule' },
  { key: 'finance.read', label: 'View finance', module: 'finance' },
  { key: 'finance.manage', label: 'Manage finance', module: 'finance' },
  { key: 'hr.read', label: 'View HR', module: 'hr' },
  { key: 'hr.manage', label: 'Manage HR', module: 'hr' },
  { key: 'inventory.read', label: 'View inventory', module: 'inventory' },
  { key: 'inventory.manage', label: 'Manage inventory', module: 'inventory' },
  { key: 'complaints.read', label: 'View complaints', module: 'complaints' },
  { key: 'complaints.manage', label: 'Manage complaints', module: 'complaints' },
];

/** Mock API response shape for permissions (permsRes) */
export const mockPermissionsRes: PermissionsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockPermissions,
};
