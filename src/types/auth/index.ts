// Shapes of the API gateway's auth, profile and permission endpoints.

export interface IPageMeta {
  currentPage: number;
  lastPage: number;
  perPage: number;
  totalRecords: number;
}

export interface ILoginPayload {
  email: string;
  password: string;
}

export interface ILoginResponse {
  id: string;
  accessToken: string;
  refreshToken: string;
}

export interface ISignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface IChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

export interface IUserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  active: boolean;
}

export type Scope = "PLATFORM" | "ORGANIZATION";

/** A permission inside a module group (`/permissions/me`, `/permissions/tree`). */
export interface IPermissionRef {
  id: string;
  name: string;
  description: string;
}

export interface IPermissionGroup {
  module: string;
  permissions: IPermissionRef[];
}

export interface IOrganizationAccess {
  organizationId: string;
  organizationCode: string;
  organizationName: string;
  roles: string[];
  permissions: IPermissionGroup[];
}

/**
 * `GET /permissions/me` comes back in four shapes:
 * - platform admin: `scope: "PLATFORM"` with `roles` and `permissions`
 * - one organization: `scope: "ORGANIZATION"`, the organization fields, `roles` and `permissions`
 * - several organizations: `scope: "ORGANIZATION"` and `organizations[]`, no top-level roles/permissions
 * - no role (new signup, or organization deactivated): no `scope`, empty `roles` and `permissions`
 */
export interface IMyPermissions {
  userId: string;
  scope?: Scope;
  organizationId?: string;
  organizationCode?: string;
  organizationName?: string;
  roles?: string[];
  permissions?: IPermissionGroup[];
  organizations?: IOrganizationAccess[];
}

/** A permission from `GET /permissions` and `GET /permissions/{id}`. */
export interface IPermission {
  id: string;
  name: string;
  module: string;
  description: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface IPermissionListParams {
  /** Starts at 1. */
  page?: number;
  /** At most 100. */
  size?: number;
  /** Matches the code or the description. */
  search?: string;
  module?: string;
}
