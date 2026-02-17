import type { User } from './user';
import type { Role } from './role';
import type { PermissionKey } from './permission';

export interface ApiListResponse<T> {
  data: T[];
}

export interface ApiItemResponse<T> {
  data: T;
}

export interface ApiErrorResponse {
  message: string;
  details?: unknown;
}

/** Mock API response shape used in this project */
export interface ApiResponse<T> {
  status: number;
  msg: string;
  data: T;
  message?: string;
}

export interface LoginResponsePayload {
  accessToken: string;
  user: User & {
    role?: Role;
    permissions?: PermissionKey[];
  };
}
