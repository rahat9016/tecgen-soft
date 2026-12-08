import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { logoutUser, setUserId } from "../lib/redux/features/auth/authSlice";
import { setActiveOrganization } from "../lib/redux/features/permission/permissionSlice";
import { useAppDispatch } from "../lib/redux/hooks";
import { authService, permissionService } from "../services/auth";
import {
  clearAuthTokens,
  getRefreshToken,
  isLoggedIn,
  storeAuthTokens,
} from "../services/auth.service";
import {
  IChangePasswordPayload,
  ILoginPayload,
  IMyPermissions,
  ISignupPayload,
  IUserProfile,
} from "../types/auth";
import { IGenericErrorResponse } from "../types/common/common";
import { ACTIVE_ORGANIZATION_KEY, authQueryKeys } from "./usePermissions";

/**
 * Logs in, stores both tokens, then loads `/permissions/me` straight away (its `scope` decides the
 * panel). `onSuccess` gets `null` when that second call failed; the admin layout loads it again.
 */
export const useAuth = (
  onSuccess?: (permissions: IMyPermissions | null) => void
) => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation<
    IMyPermissions | null,
    IGenericErrorResponse,
    ILoginPayload
  >({
    mutationFn: async (credentials) => {
      const data = await authService.login(credentials);
      storeAuthTokens(data);
      dispatch(setUserId(data.id));

      // Anything cached belongs to whoever was signed in before.
      queryClient.removeQueries({ queryKey: authQueryKeys.all });
      try {
        return await queryClient.fetchQuery({
          queryKey: authQueryKeys.myPermissions(),
          queryFn: permissionService.getMyPermissions,
        });
      } catch {
        return null;
      }
    },
    onSuccess: (permissions) => {
      toast.success("Logged in successfully");
      onSuccess?.(permissions);
    },
  });
};

/** Creates an account. It has no role yet, so the panel shows "no access" until one is given. */
export const useSignup = (onSuccess?: (user: IUserProfile) => void) =>
  useMutation<IUserProfile, IGenericErrorResponse, ISignupPayload>({
    mutationFn: authService.signup,
    onSuccess: (user) => {
      toast.success("Account created. Please log in.");
      onSuccess?.(user);
    },
  });

/**
 * Revokes both tokens on the server when it can, then always clears them here.
 * `redirectTo: null` keeps the visitor on the current page (public site).
 */
export const useLogout = (redirectTo: string | null = "/auth/login") => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async () => {
      if (!isLoggedIn()) return;
      try {
        await authService.logout(getRefreshToken());
      } catch {
        // Token already dead or server unreachable: signing out here is still right.
      }
    },
    onSettled: () => {
      clearAuthTokens();
      try {
        localStorage.removeItem(ACTIVE_ORGANIZATION_KEY);
      } catch {
        // ignore
      }
      dispatch(logoutUser());
      dispatch(setActiveOrganization(null));
      queryClient.removeQueries({ queryKey: authQueryKeys.all });
      toast.success("Logged out successfully");
      if (redirectTo) router.replace(redirectTo);
    },
  });
};

export const useChangePassword = (onSuccess?: () => void) =>
  useMutation<unknown, IGenericErrorResponse, IChangePasswordPayload>({
    mutationFn: authService.changePassword,
    onSuccess: () => {
      toast.success("Password changed successfully");
      onSuccess?.();
    },
  });
