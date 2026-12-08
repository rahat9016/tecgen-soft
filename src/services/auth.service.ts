import axios from "axios";
import Cookies from "js-cookie";
import { removeAuthCookies } from "../actions/cookiesAction";
import { gatewayURL } from "../config/envConfig";
import { authKey, refreshTokenKey } from "../constants/auth/storageKey";
import { IGenericErrorResponse } from "../types/common/common";

/** The gateway keeps a refresh token for 7 days; its cookie expires with it. */
const REFRESH_TOKEN_DAYS = 7;

const cookieOptions = (): Cookies.CookieAttributes => ({
  path: "/",
  sameSite: "lax",
  secure:
    typeof window !== "undefined" && window.location.protocol === "https:",
});

export const getAccessToken = () => Cookies.get(authKey);
export const getRefreshToken = () => Cookies.get(refreshTokenKey);

/** True while a token cookie is present. The server still decides whether it is valid. */
export const isLoggedIn = () => !!getAccessToken() || !!getRefreshToken();

export const storeAuthTokens = ({
  accessToken,
  refreshToken,
}: {
  accessToken: string;
  refreshToken?: string;
}) => {
  // The access token lives 15 minutes on the server; a 401 triggers a refresh, so the cookie
  // itself needs no expiry.
  Cookies.set(authKey, accessToken, cookieOptions());
  if (refreshToken) {
    Cookies.set(refreshTokenKey, refreshToken, {
      ...cookieOptions(),
      expires: REFRESH_TOKEN_DAYS,
    });
  }
};

export const clearAuthTokens = () => {
  Cookies.remove(authKey, { path: "/" });
  Cookies.remove(refreshTokenKey, { path: "/" });
  // Leftovers from the old login flow.
  localStorage.removeItem(authKey);
  removeAuthCookies().catch(() => undefined);
};

let refreshing: Promise<string> | null = null;

/**
 * Trades the refresh token for a new access token (the refresh token itself stays the same).
 * Concurrent 401s share one request. Rejects with the gateway's error; a 4xx means the session
 * is over.
 */
export const getNewAccessToken = (): Promise<string> => {
  if (!refreshing) {
    refreshing = (async () => {
      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        const error: IGenericErrorResponse = {
          statusCode: 401,
          message: "Session expired. Please log in again.",
          errorMessages: [],
        };
        throw error;
      }

      // Plain axios: this call must not go through the instance interceptors.
      const response = await axios.post(
        `${gatewayURL}/auth/refresh-token`,
        { refreshToken },
        { headers: { "Content-Type": "application/json" }, timeout: 60000 }
      );
      const accessToken: string | undefined = response.data?.data?.accessToken;
      if (!accessToken) throw new Error("Refresh returned no access token");

      storeAuthTokens({ accessToken });
      return accessToken;
    })().finally(() => {
      refreshing = null;
    });
  }
  return refreshing;
};

let redirecting = false;

/**
 * The session can't be renewed: drop the tokens. Inside the admin panel, also open the login page
 * and come back here after; on public pages the visitor just ends up signed out.
 */
export const redirectToLogin = () => {
  clearAuthTokens();
  if (typeof window === "undefined" || redirecting) return;
  if (!window.location.pathname.startsWith("/admin")) return;

  redirecting = true;
  const back = window.location.pathname + window.location.search;
  window.location.assign(`/auth/login?redirect=${encodeURIComponent(back)}`);
};
