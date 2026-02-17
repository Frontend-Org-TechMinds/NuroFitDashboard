/**
 * Permission format: module.action (e.g. users.read, roles.manage)
 */
export type PermissionKey = string;

export interface PermissionDefinition {
  key: PermissionKey;
  label: string;
  description?: string;
  module: string;
}
