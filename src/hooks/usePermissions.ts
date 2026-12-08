import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useCallback, useMemo } from "react";
import { setActiveOrganization as setActiveOrganizationAction } from "../lib/redux/features/permission/permissionSlice";
import { useAppDispatch, useAppSelector } from "../lib/redux/hooks";
import { permissionService } from "../services/auth";
import { IMyPermissions, IPermissionListParams } from "../types/auth";
import { IGenericErrorResponse } from "../types/common/common";
import { resolveAccess } from "../utils/permissions";

export const ACTIVE_ORGANIZATION_KEY = "activeOrganizationId";

export const authQueryKeys = {
  all: ["auth"] as const,
  me: () => [...authQueryKeys.all, "me"] as const,
  myPermissions: () => [...authQueryKeys.all, "permissions", "me"] as const,
  permissionList: (params: IPermissionListParams) =>
    [...authQueryKeys.all, "permissions", "list", params] as const,
  permissionTree: () => [...authQueryKeys.all, "permissions", "tree"] as const,
  permission: (id: string) =>
    [...authQueryKeys.all, "permissions", "detail", id] as const,
};

const FIVE_MINUTES = 5 * 60 * 1000;

/** `GET /permissions/me`. Loaded right after login and cached for the session. */
export const useMyPermissions = (enabled = true) =>
  useQuery<IMyPermissions, IGenericErrorResponse>({
    queryKey: authQueryKeys.myPermissions(),
    queryFn: permissionService.getMyPermissions,
    staleTime: FIVE_MINUTES,
    retry: false,
    enabled,
  });

/** Scope, roles and permission codes of the signed-in user, plus `can(code)`. */
export const useAccess = (enabled = true) => {
  const query = useMyPermissions(enabled);
  const dispatch = useAppDispatch();
  const activeOrganizationId = useAppSelector(
    (state) => state.permission.activeOrganizationId
  );

  const access = useMemo(
    () => (query.data ? resolveAccess(query.data, activeOrganizationId) : null),
    [query.data, activeOrganizationId]
  );

  const can = useCallback(
    (code: string) => !!access?.codes.has(code),
    [access]
  );

  const setActiveOrganization = useCallback(
    (organizationId: string) => {
      dispatch(setActiveOrganizationAction(organizationId));
      try {
        localStorage.setItem(ACTIVE_ORGANIZATION_KEY, organizationId);
      } catch {
        // Storage blocked: the choice lasts for this visit only.
      }
    },
    [dispatch]
  );

  return { ...query, access, can, setActiveOrganization };
};

/** `GET /permissions` (needs `PERMISSION_READ`). */
export const usePermissionList = (params: IPermissionListParams) =>
  useQuery<
    Awaited<ReturnType<typeof permissionService.getPermissions>>,
    IGenericErrorResponse
  >({
    queryKey: authQueryKeys.permissionList(params),
    queryFn: () => permissionService.getPermissions(params),
    placeholderData: keepPreviousData,
    staleTime: FIVE_MINUTES,
    retry: false,
  });

/** `GET /permissions/tree` (needs `PERMISSION_READ`). */
export const usePermissionTree = (enabled = true) =>
  useQuery<
    Awaited<ReturnType<typeof permissionService.getPermissionTree>>,
    IGenericErrorResponse
  >({
    queryKey: authQueryKeys.permissionTree(),
    queryFn: permissionService.getPermissionTree,
    staleTime: FIVE_MINUTES,
    retry: false,
    enabled,
  });

/** `GET /permissions/{id}` (needs `PERMISSION_READ`). */
export const usePermissionDetail = (id: string | null) =>
  useQuery<
    Awaited<ReturnType<typeof permissionService.getPermission>>,
    IGenericErrorResponse
  >({
    queryKey: authQueryKeys.permission(id ?? ""),
    queryFn: () => permissionService.getPermission(id as string),
    staleTime: FIVE_MINUTES,
    retry: false,
    enabled: !!id,
  });
