// One axios instance for the whole app. Its two interceptors do the auth plumbing,
// so pages never deal with tokens:
//   1. Request: attach the access token (except on the /auth/ endpoints).
//   2. Response: on a 401, refresh the access token ONCE and retry the request.
//      If the refresh fails too, the session is over: sign out, and the route
//      guard sends the user to /login.
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

import { useAuthStore } from "@/features/auth/store";
import type { TokenPair } from "@/features/auth/types";

export const api = axios.create({ baseURL: "/api", timeout: 15000 });

type RetriableRequest = InternalAxiosRequestConfig & { _retried?: boolean };

// Login, register, refresh and logout must never carry a token: an expired
// one would make Django answer 401 even on these public endpoints.
const isAuthEndpoint = (url?: string) => url?.startsWith("/auth/") ?? false;

api.interceptors.request.use((config) => {
  const { access } = useAuthStore.getState();
  if (access && !isAuthEndpoint(config.url) && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${access}`;
  }
  return config;
});

// Single flight: if 3 requests fail with 401 at the same time, only ONE refresh
// call goes out and the 3 wait for it. This matters because the backend rotates
// and blacklists refresh tokens: a second refresh with the old token would fail.
let refreshInFlight: Promise<string> | null = null;

function refreshAccessToken(): Promise<string> {
  refreshInFlight ??= (async () => {
    const { refresh, setTokens } = useAuthStore.getState();
    if (!refresh) {
      throw new Error("No refresh token");
    }
    // Plain axios (not `api`) so this call never goes through our own interceptors.
    const { data } = await axios.post<TokenPair>("/api/auth/refresh/", { refresh });
    setTokens({ access: data.access, refresh: data.refresh ?? refresh });
    return data.access;
  })().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as RetriableRequest | undefined;
    const canRetry =
      error.response?.status === 401 &&
      request !== undefined &&
      !request._retried &&
      !isAuthEndpoint(request.url);

    if (!canRetry) {
      return Promise.reject(error);
    }

    request._retried = true;
    try {
      // Race: this request left with an old token while another request was
      // already refreshing. The store has a newer token: just retry with it.
      const current = useAuthStore.getState().access;
      const alreadyRefreshed =
        current !== null && request.headers.Authorization !== `Bearer ${current}`;
      const access = alreadyRefreshed ? current : await refreshAccessToken();
      request.headers.Authorization = `Bearer ${access}`;
      return api(request);
    } catch {
      useAuthStore.getState().signOut();
      return Promise.reject(error);
    }
  },
);
