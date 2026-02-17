import type { User } from 'src/types/admin';
import type { UsersApiResponse } from './types';

const nowIso = () => new Date().toISOString();

/** Minimal role names for display when roles API is unavailable (keyed by roleId) */
export const mockRoleNames: Record<string, string> = {
  admin: 'Admin',
  reception: 'Reception',
  specialist_doctor: 'Specialist Doctor',
  schedule_coordinator: 'Schedule Coordinator',
  hr_accounts: 'HR & Accounts',
  restaurant: 'Restaurant',
};

function mk(
  id: string,
  displayName: string,
  email: string,
  roleId: string,
  status: User['status'],
  phoneNumber?: string
): User {
  const t = nowIso();
  return {
    id,
    displayName,
    email,
    phoneNumber: phoneNumber ?? '',
    roleId,
    status,
    branchIds: ['branch-1'],
    createdAt: t,
    updatedAt: t,
  };
}

/** Mock users list for development / fallback when API is unavailable */
export const mockUsers: User[] = [
  mk('nf-admin-1', 'NF Admin', 'admin@nf.local', 'admin', 'active'),
  mk('nf-user-2', 'Reception One', 'reception@nf.local', 'reception', 'active', '+20 100 000 0001'),
  mk('nf-user-3', 'Dr. Sarah', 'sarah@nf.local', 'specialist_doctor', 'active', '+20 100 000 0002'),
  mk('nf-user-4', 'Schedule Coordinator', 'schedule@nf.local', 'schedule_coordinator', 'active'),
  mk('nf-user-5', 'HR Manager', 'hr@nf.local', 'hr_accounts', 'active'),
  mk('nf-user-6', 'Restaurant Staff', 'restaurant@nf.local', 'restaurant', 'blocked'),
];

/** Mock API response shape for users (usersRes) */
export const mockUsersRes: UsersApiResponse = {
  status: 200,
  msg: 'success',
  data: mockUsers,
};
