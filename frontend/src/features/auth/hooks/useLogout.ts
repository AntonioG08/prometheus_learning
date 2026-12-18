// Logout = blacklist the refresh token in Django, then forget the session locally.
// We sign out locally even if the backend call fails (expired token, server down):
// the user asked to leave, so they leave.
import { useState } from "react";

import { authApi } from "@/features/auth/api";
import { useAuthStore } from "@/features/auth/store";

export function useLogout() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const logout = async () => {
    setIsLoggingOut(true);
    const { refresh, signOut } = useAuthStore.getState();
    try {
      if (refresh) {
        await authApi.logout(refresh);
      }
    } catch {
      // Nothing to do: the local sign-out below is what matters.
    } finally {
      signOut(); // The route guard reacts and sends the user to /login.
    }
  };

  return { logout, isLoggingOut };
}
