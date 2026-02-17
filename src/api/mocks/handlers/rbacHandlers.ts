import { http, HttpResponse } from 'msw';
import type { PermissionDefinition, PermissionKey, Role, RbacRoleId, User } from 'src/types/rbac';

const fakeRequest = (time: number) => new Promise((res) => setTimeout(res, time));

const STORAGE_KEYS = {
  users: 'nf_rbac_users',
  roles: 'nf_rbac_roles',
  permissions: 'nf_rbac_permissions',
} as const;

function nowIso() {
  return new Date().toISOString();
}

function readJson<T>(key: string): T | null {
  const raw = window.localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function seedPermissions(): PermissionDefinition[] {
  // Minimal set for Admin module now + forward-looking modules.
  const perms: PermissionDefinition[] = [
    // RBAC / Admin module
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

    // Forward-looking: modules/tabs in NF dashboard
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

  return perms;
}

function seedRoles(allPermissionKeys: PermissionKey[]): Role[] {
  const t = nowIso();

  const mk = (id: RbacRoleId, name: string, permissionKeys: PermissionKey[], description?: string): Role => ({
    id,
    name,
    description,
    permissionKeys,
    createdAt: t,
    updatedAt: t,
  });

  return [
    mk('admin', 'Admin', [...allPermissionKeys], 'Full access to all modules and actions.'),
    mk('reception', 'Reception', ['patients.read', 'patients.create', 'patients.update', 'finance.read', 'finance.manage']),
    mk('specialist_doctor', 'Specialist Doctor', ['patients.read', 'sessions.manage', 'schedule.read']),
    mk('schedule_coordinator', 'Schedule Coordinator', ['patients.read', 'schedule.read', 'schedule.manage']),
    mk('hr_accounts', 'HR & Accounts', ['patients.read', 'patients.create', 'patients.update', 'hr.read', 'hr.manage', 'finance.read', 'finance.manage']),
    mk('restaurant', 'Restaurant', ['inventory.read', 'inventory.manage', 'finance.read']),
  ];
}

function seedUsers(): User[] {
  const t = nowIso();
  // Default admin user for development.
  return [
    {
      id: 'nf-admin-1',
      displayName: 'NF Admin',
      email: 'admin@nf.local',
      phoneNumber: '',
      password: 'admin1234',
      roleId: 'admin',
      status: 'active',
      branchIds: ['branch-1'],
      createdAt: t,
      updatedAt: t,
    },
  ];
}

function ensureSeeded() {
  let permissions = readJson<PermissionDefinition[]>(STORAGE_KEYS.permissions);
  if (!permissions || permissions.length === 0) {
    permissions = seedPermissions();
    writeJson(STORAGE_KEYS.permissions, permissions);
  }

  let roles = readJson<Role[]>(STORAGE_KEYS.roles);
  if (!roles || roles.length === 0) {
    const keys = permissions.map((p) => p.key);
    roles = seedRoles(keys);
    writeJson(STORAGE_KEYS.roles, roles);
  }

  let users = readJson<User[]>(STORAGE_KEYS.users);
  if (!users || users.length === 0) {
    users = seedUsers();
    writeJson(STORAGE_KEYS.users, users);
  }

  return { users, roles, permissions };
}

function jsonOk<T>(data: T) {
  // Keep the same response shape as the rest of this template’s mock APIs.
  return HttpResponse.json({
    status: 200,
    msg: 'success',
    data,
  });
}

function jsonError(status: number, message: string, details?: unknown) {
  return HttpResponse.json({
    status,
    msg: 'failed',
    message,
    details,
  });
}

export const rbacHandlers = [
  // Permissions
  http.get('/api/admin/permissions', async () => {
    await fakeRequest(300);
    const { permissions } = ensureSeeded();
    return jsonOk(permissions);
  }),

  // Roles
  http.get('/api/admin/roles', async () => {
    await fakeRequest(300);
    const { roles } = ensureSeeded();
    return jsonOk(roles);
  }),

  http.post('/api/admin/roles', async ({ request }) => {
    await fakeRequest(500);
    const { roles } = ensureSeeded();

    const body = (await request.json()) as Partial<Role>;
    if (!body.name || !body.id) return jsonError(400, 'Role must include id and name');
    if (!Array.isArray(body.permissionKeys)) return jsonError(400, 'Role must include permissionKeys[]');

    const exists = roles.some((r) => r.id === body.id);
    if (exists) return jsonError(409, 'Role id already exists');

    const t = nowIso();
    const newRole: Role = {
      id: body.id,
      name: body.name,
      description: body.description ?? '',
      permissionKeys: body.permissionKeys,
      createdAt: t,
      updatedAt: t,
    };

    const next = [newRole, ...roles];
    writeJson(STORAGE_KEYS.roles, next);
    return jsonOk(newRole);
  }),

  http.put('/api/admin/roles/:id', async ({ params, request }) => {
    await fakeRequest(500);
    const { roles } = ensureSeeded();
    const id = String(params.id);

    const idx = roles.findIndex((r) => String(r.id) === id);
    if (idx === -1) return jsonError(404, 'Role not found');

    const body = (await request.json()) as Partial<Role>;
    const updated: Role = {
      ...roles[idx],
      name: body.name ?? roles[idx].name,
      description: body.description ?? roles[idx].description,
      permissionKeys: Array.isArray(body.permissionKeys) ? body.permissionKeys : roles[idx].permissionKeys,
      updatedAt: nowIso(),
    };

    const next = [...roles];
    next[idx] = updated;
    writeJson(STORAGE_KEYS.roles, next);
    return jsonOk(updated);
  }),

  http.delete('/api/admin/roles/:id', async ({ params }) => {
    await fakeRequest(400);
    const { roles, users } = ensureSeeded();
    const id = String(params.id);

    // Prevent deleting role if assigned to users
    const inUse = users.some((u) => String(u.roleId) === id);
    if (inUse) return jsonError(409, 'Cannot delete role: role is assigned to one or more users');

    const next = roles.filter((r) => String(r.id) !== id);
    if (next.length === roles.length) return jsonError(404, 'Role not found');

    writeJson(STORAGE_KEYS.roles, next);
    return jsonOk(true);
  }),

  // Users
  http.get('/api/admin/users', async () => {
    await fakeRequest(300);
    const { users } = ensureSeeded();

    // Never return passwords in list calls
    const safeUsers = users.map((u) => ({ ...u, password: undefined }));
    return jsonOk(safeUsers);
  }),

  http.post('/api/admin/users', async ({ request }) => {
    await fakeRequest(600);
    const { users, roles } = ensureSeeded();

    const body = (await request.json()) as Partial<User>;
    if (!body.displayName || !body.email || !body.roleId) {
      return jsonError(400, 'User must include displayName, email, roleId');
    }

    const roleExists = roles.some((r) => String(r.id) === String(body.roleId));
    if (!roleExists) return jsonError(400, 'Invalid roleId');

    const emailTaken = users.some((u) => u.email.toLowerCase() === body.email!.toLowerCase());
    if (emailTaken) return jsonError(409, 'Email already exists');

    const t = nowIso();
    const newUser: User = {
      id: `nf-user-${crypto.randomUUID?.() ?? String(Date.now())}`,
      displayName: body.displayName,
      email: body.email,
      phoneNumber: body.phoneNumber ?? '',
      password: body.password ?? 'changeme123',
      roleId: body.roleId,
      status: body.status ?? 'active',
      branchIds: body.branchIds ?? ['branch-1'],
      createdAt: t,
      updatedAt: t,
    };

    const next = [newUser, ...users];
    writeJson(STORAGE_KEYS.users, next);

    return jsonOk({ ...newUser, password: undefined });
  }),

  http.put('/api/admin/users/:id', async ({ params, request }) => {
    await fakeRequest(600);
    const { users, roles } = ensureSeeded();
    const id = String(params.id);

    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return jsonError(404, 'User not found');

    const body = (await request.json()) as Partial<User>;

    if (body.roleId) {
      const roleExists = roles.some((r) => String(r.id) === String(body.roleId));
      if (!roleExists) return jsonError(400, 'Invalid roleId');
    }

    if (body.email && body.email.toLowerCase() !== users[idx].email.toLowerCase()) {
      const emailTaken = users.some((u) => u.email.toLowerCase() === body.email!.toLowerCase() && u.id !== id);
      if (emailTaken) return jsonError(409, 'Email already exists');
    }

    const updated: User = {
      ...users[idx],
      displayName: body.displayName ?? users[idx].displayName,
      email: body.email ?? users[idx].email,
      phoneNumber: body.phoneNumber ?? users[idx].phoneNumber,
      password: body.password ?? users[idx].password,
      roleId: body.roleId ?? users[idx].roleId,
      status: body.status ?? users[idx].status,
      branchIds: body.branchIds ?? users[idx].branchIds,
      updatedAt: nowIso(),
    };

    const next = [...users];
    next[idx] = updated;
    writeJson(STORAGE_KEYS.users, next);

    return jsonOk({ ...updated, password: undefined });
  }),

  http.delete('/api/admin/users/:id', async ({ params }) => {
    await fakeRequest(500);
    const { users } = ensureSeeded();
    const id = String(params.id);

    const next = users.filter((u) => u.id !== id);
    if (next.length === users.length) return jsonError(404, 'User not found');

    writeJson(STORAGE_KEYS.users, next);
    return jsonOk(true);
  }),

  http.patch('/api/admin/users/:id/block', async ({ params, request }) => {
    await fakeRequest(400);
    const { users } = ensureSeeded();
    const id = String(params.id);

    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return jsonError(404, 'User not found');

    const body = (await request.json()) as { status?: 'active' | 'blocked' } | undefined;
    const nextStatus = body?.status ?? (users[idx].status === 'active' ? 'blocked' : 'active');

    const updated: User = { ...users[idx], status: nextStatus, updatedAt: nowIso() };
    const next = [...users];
    next[idx] = updated;
    writeJson(STORAGE_KEYS.users, next);

    return jsonOk({ ...updated, password: undefined });
  }),
];

