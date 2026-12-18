// Route guard: a logged-in user has nothing to do on /login or /register.
// After a successful login this is what moves the user forward: back to the page
// RequireAuth remembered in `from`, or to the home page.
import { Navigate, Outlet, useLocation } from "react-router";

import { useAuth } from "@/features/auth/hooks/useAuth";

export default function RedirectIfAuthenticated() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    const from = (location.state as { from?: string } | null)?.from ?? "/";
    return <Navigate to={from} replace />;
  }
  return <Outlet />;
}
