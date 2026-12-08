import {
  IMyPermissions,
  IOrganizationAccess,
  IPermissionGroup,
  Scope,
} from "../types/auth";

/** Permission codes the admin panel checks. The full list comes from `GET /permissions`. */
export const PERMISSIONS = {
  PERMISSION_READ: "PERMISSION_READ",
} as const;

export interface IActiveOrganization {
  id: string;
  code: string;
  name: string;
}

/** `/permissions/me` flattened for the organization the panel is working on. */
export interface IAccess {
  userId: string;
  /** `null` = no role anywhere: show the "no access" screen. */
  scope: Scope | null;
  roles: string[];
  groups: IPermissionGroup[];
  /** Permission codes (`permissions[].permissions[].name`). */
  codes: ReadonlySet<string>;
  organization: IActiveOrganization | null;
  /** Filled only for members of more than one organization. */
  organizations: IOrganizationAccess[];
}

const codesOf = (groups: IPermissionGroup[]) =>
  new Set(groups.flatMap((g) => g.permissions.map((p) => p.name)));

/**
 * Members of several organizations get `organizations[]` and no top-level roles or permissions;
 * `activeOrganizationId` picks which one applies (the first one when unset or no longer valid).
 */
export function resolveAccess(
  me: IMyPermissions,
  activeOrganizationId?: string | null
): IAccess {
  const organizations = me.organizations ?? [];

  if (organizations.length > 0) {
    const org =
      organizations.find((o) => o.organizationId === activeOrganizationId) ??
      organizations[0];
    const groups = org.permissions ?? [];
    return {
      userId: me.userId,
      scope: me.scope ?? "ORGANIZATION",
      roles: org.roles ?? [],
      groups,
      codes: codesOf(groups),
      organization: {
        id: org.organizationId,
        code: org.organizationCode,
        name: org.organizationName,
      },
      organizations,
    };
  }

  const groups = me.permissions ?? [];
  return {
    userId: me.userId,
    scope: me.scope ?? null,
    roles: me.roles ?? [],
    groups,
    codes: codesOf(groups),
    organization:
      me.scope === "ORGANIZATION" && me.organizationId
        ? {
            id: me.organizationId,
            code: me.organizationCode ?? "",
            name: me.organizationName ?? "",
          }
        : null,
    organizations: [],
  };
}

/** `ORGANIZATION_ADMIN` → `Organization Admin` */
export function humanizeCode(code: string) {
  return code
    .toLowerCase()
    .split("_")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
