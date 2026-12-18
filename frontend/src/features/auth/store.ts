// The session, in one place: tokens + the logged-in user.
// `persist` saves it to localStorage so a page reload keeps you logged in.
// POC trade-off: localStorage is readable by any script on the page (XSS risk).
// Production plan: refresh token in an httpOnly cookie (see the ADR).
import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { TokenPair, User } from "@/features/auth/types";

type AuthState = {
  access: string | null;
  refresh: string | null;
  user: User | null;
  signIn: (tokens: TokenPair, user: User) => void;
  setTokens: (tokens: TokenPair) => void;
  setUser: (user: User) => void;
  signOut: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      access: null,
      refresh: null,
      user: null,
      signIn: (tokens, user) => set({ ...tokens, user }),
      setTokens: (tokens) => set(tokens),
      setUser: (user) => set({ user }),
      signOut: () => set({ access: null, refresh: null, user: null }),
    }),
    {
      name: "prometheus-auth",
      // Save only the data, never the functions.
      partialize: ({ access, refresh, user }) => ({ access, refresh, user }),
    },
  ),
);
