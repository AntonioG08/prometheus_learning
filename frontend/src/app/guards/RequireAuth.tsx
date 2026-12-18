// Route guard: lets logged-in users through; sends everyone else to /login,
// remembering where they wanted to go so login can bring them back.
import { Navigate, Outlet, useLocation } from "react-router";

import { useAuth } from "@/features/auth/hooks/useAuth";

export default function RequireAuth() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
