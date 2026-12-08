import { AxiosRequestConfig } from "axios";
import {
  axiosInstance,
  gatewayInstance,
} from "../helpers/axios/axiosInstance";
import {
  IChangePasswordPayload,
  ILoginPayload,
  ILoginResponse,
  IMyPermissions,
  IPageMeta,
  IPermission,
  IPermissionGroup,
  IPermissionListParams,
  ISignupPayload,
  IUserProfile,
} from "../types/auth";

/** What the instances resolve with after unwrapping the `{ success, message, data, meta }` envelope. */
interface IUnwrapped<T> {
  data: T;
  meta?: IPageMeta;
  message?: string;
}

const MAX_PAGE_SIZE = 100;

export const authService = {
  /** Public. 401 = wrong email or password; 429 = over 5 tries a minute from this IP. */
  login: async (credentials: ILoginPayload) => {
    const response = (await gatewayInstance.post(
      "/auth/login",
      credentials
    )) as IUnwrapped<ILoginResponse>;
    return response.data;
  },

  /** Public. The new account has no role: it can log in but has no access yet. */
  signup: async (payload: ISignupPayload) => {
    const response = (await gatewayInstance.post(
      "/auth/signup",
      payload
    )) as IUnwrapped<IUserProfile>;
    return response.data;
  },

  /** Revokes the current access token and the refresh token sent with it. */
  logout: async (refreshToken?: string) => {
    await gatewayInstance.post(
      "/auth/logout",
      refreshToken ? { refreshToken } : {}
    );
  },

  changePassword: async (payload: IChangePasswordPayload) => {
    const response = (await gatewayInstance.post(
      "/auth/change-password",
      payload
    )) as IUnwrapped<null>;
    return response;
  },

  getProfile: async () => {
    const response = (await gatewayInstance.get(
      "/users/me"
    )) as IUnwrapped<IUserProfile>;
    return response.data;
  },
};

export const permissionService = {
  /** Any signed-in user. `scope` picks the panel, the codes pick menu items and buttons. */
  getMyPermissions: async () => {
    const response = (await gatewayInstance.get(
      "/permissions/me"
    )) as IUnwrapped<IMyPermissions>;
    return response.data;
  },

  /** Needs `PERMISSION_READ`. Organization admins only get organization permissions back. */
  getPermissions: async ({
    page = 1,
    size = 20,
    search,
    module,
  }: IPermissionListParams = {}) => {
    const params: Record<string, string | number> = {
      page: Math.max(1, page),
      size: Math.min(Math.max(1, size), MAX_PAGE_SIZE),
    };
    if (search?.trim()) params.search = search.trim();
    if (module) params.module = module;

    const response = (await gatewayInstance.get("/permissions", {
      params,
    })) as IUnwrapped<IPermission[]>;
    return { data: response.data ?? [], meta: response.meta };
  },

  /** Needs `PERMISSION_READ`. Grouped by module, for role permission checkboxes. */
  getPermissionTree: async () => {
    const response = (await gatewayInstance.get(
      "/permissions/tree"
    )) as IUnwrapped<IPermissionGroup[]>;
    return response.data ?? [];
  },

  /** Needs `PERMISSION_READ`. */
  getPermission: async (id: string) => {
    const response = (await gatewayInstance.get(
      `/permissions/${encodeURIComponent(id)}`
    )) as IUnwrapped<IPermission>;
    return response.data;
  },
};

export const postService = {
  request: async (
    endpoint: string,
    data: FormData | Record<string, unknown>,
    config: AxiosRequestConfig = {}
  ) => {
    const response = await axiosInstance.post(endpoint, data, config);
    return response.data;
  },

  patch: async (
    endpoint: string,
    data: Record<string, unknown> | FormData,
    config: AxiosRequestConfig = {}
  ) => {
    const response = await axiosInstance.patch(endpoint, data, config);
    return response.data;
  },
};
export const deleteService = {
  delete: async (endpoint: string) => {
    const response = await axiosInstance.delete(endpoint);
    return response.data;
  },
};
