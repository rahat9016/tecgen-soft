import { gatewayURL, getBaseUrl } from "@/src/config/envConfig";
import {
  getAccessToken,
  getNewAccessToken,
  redirectToLogin,
} from "@/src/services/auth.service";
import { IGenericErrorResponse } from "@/src/types/common/common";
import axios, { AxiosError, AxiosInstance } from "axios";
import { toast } from "react-toastify";

declare module "axios" {
  interface AxiosRequestConfig {
    /** Set after one refresh-and-retry, so a second 401 is final. */
    _retry?: boolean;
  }
}

/** Gateway endpoints that take no token and must never trigger a refresh. */
const PUBLIC_ENDPOINTS = [
  "/auth/login",
  "/auth/signup",
  "/auth/refresh-token",
];
const isPublic = (url?: string) =>
  !!url && PUBLIC_ENDPOINTS.some((p) => url.includes(p));

function parseRetryAfter(value: unknown): number | undefined {
  if (value === undefined || value === null) return undefined;
  const seconds = Number(value);
  if (Number.isFinite(seconds) && seconds >= 0) return Math.ceil(seconds);
  const at = Date.parse(String(value));
  return Number.isNaN(at)
    ? undefined
    : Math.max(0, Math.ceil((at - Date.now()) / 1000));
}

/**
 * One error shape for both APIs. The status comes from HTTP, never from the body: a revoked token
 * answers 401 with `{ timestamp, status, error, message, path }` and no `code`.
 */
export function toErrorResponse(error: unknown): IGenericErrorResponse {
  const err = error as AxiosError<Record<string, unknown>>;
  const res = err?.response;
  if (!res) {
    return {
      statusCode: 0,
      message: "Can't reach the server. Check your connection and try again.",
      errorMessages: [],
    };
  }

  const body = (res.data ?? {}) as Record<string, unknown>;
  const message =
    (typeof body.message === "string" && body.message) ||
    (typeof body.error === "string" && body.error) ||
    "Something went wrong";

  return {
    statusCode: res.status,
    code: typeof body.code === "string" ? body.code : undefined,
    message,
    errorMessages: [],
    errors: Array.isArray(body.errors) ? body.errors : undefined,
    retryAfter:
      res.status === 429 ? parseRetryAfter(res.headers?.["retry-after"]) : undefined,
  };
}

function createInstance(baseURL: string): AxiosInstance {
  const instance = axios.create({ baseURL, withCredentials: true });
  instance.defaults.headers.post["Content-Type"] = "application/json";
  instance.defaults.timeout = 60000;

  instance.interceptors.request.use(
    function (config) {
      if (!(config.data instanceof FormData)) {
        config.headers["Content-Type"] = "application/json";
      } else {
        // Let the browser set the correct multipart boundary
        config.headers["Content-Type"] = "multipart/form-data";
      }

      if (!isPublic(config.url)) {
        const accessToken = getAccessToken();
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
      }
      return config;
    },
    function (error) {
      return Promise.reject(error);
    }
  );

  instance.interceptors.response.use(
    // ✅ Unwrap `{ success, message, data, meta }`
    //@ts-expect-error: response type is not always consistent
    function (response) {
      return {
        data: response?.data?.data,
        meta: response?.data?.meta,
        message: response?.data?.message,
      };
    },

    // ❌ Handle errors
    async function (error) {
      const originalRequest = error?.config;
      const status = error?.response?.status;

      // 401: refresh once and send the same request again. If the refresh is refused too,
      // the session is over and the user goes to the login page.
      if (
        status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        !isPublic(originalRequest.url)
      ) {
        originalRequest._retry = true;
        try {
          const newAccessToken = await getNewAccessToken();
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return instance(originalRequest);
        } catch (refreshError) {
          const refresh = toErrorResponse(refreshError);
          const statusCode =
            (refreshError as IGenericErrorResponse)?.statusCode ??
            refresh.statusCode;
          // Network trouble is not a dead session; anything 4xx is.
          if (statusCode >= 400 && statusCode < 500) redirectToLogin();
          return Promise.reject(toErrorResponse(error));
        }
      }

      // 403: signed in, but this user lacks the permission.
      if (status === 403) {
        toast.error("You do not have permission to access this resource");
      }

      return Promise.reject(toErrorResponse(error));
    }
  );

  return instance;
}

/** Old API (blog admin). */
const instance = createInstance(getBaseUrl());

/** API gateway (auth, profile, permissions). */
const gatewayInstance = createInstance(gatewayURL);

export { instance as axiosInstance, gatewayInstance };
