// Every auth-related call to the backend, in one place.
import { api } from "@/shared/api/client";
import type { LoginInput, RegisterInput, TokenPair, User } from "@/features/auth/types";

export const authApi = {
  async login(input: LoginInput): Promise<TokenPair> {
    const { data } = await api.post<TokenPair>("/auth/login/", input);
    return data;
  },

  async register(input: RegisterInput): Promise<void> {
    await api.post("/auth/register/", input);
  },

  // Blacklists the refresh token in Django, so it can never be used again.
  async logout(refresh: string): Promise<void> {
    await api.post("/auth/logout/", { refresh });
  },

  // `access` is passed explicitly right after login, before the session is saved.
  async getMe(access?: string): Promise<User> {
    const headers = access ? { Authorization: `Bearer ${access}` } : undefined;
    const { data } = await api.get<User>("/users/me/", { headers });
    return data;
  },
};
