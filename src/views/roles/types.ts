import type { ApiResponse } from 'src/types/admin';
import type { Role, PermissionDefinition } from 'src/types/admin';

export type RolesApiResponse = ApiResponse<Role[]>;
export type RoleApiResponse = ApiResponse<Role>;
export type PermissionsApiResponse = ApiResponse<PermissionDefinition[]>;

export interface RoleFormValues {
  id: string;
  name: string;
  description: string;
  permissionKeys: string[];
}
