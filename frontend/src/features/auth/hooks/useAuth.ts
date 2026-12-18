// The one question the rest of the app asks: is someone logged in, and who?
// Having a refresh token means we have a session (the access token can be renewed).
import { useAuthStore } from "@/features/auth/store";

export function useAuth() {
  const isAuthenticated = useAuthStore((state) => state.refresh !== null);
  const user = useAuthStore((state) => state.user);
  return { isAuthenticated, user };
}
