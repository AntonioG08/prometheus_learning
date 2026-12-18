// The app's "urls.py": which URL shows which page, and who may see it.
import { Route, Routes } from "react-router";

import RedirectIfAuthenticated from "@/app/guards/RedirectIfAuthenticated";
import RequireAuth from "@/app/guards/RequireAuth";
import AppLayout from "@/app/layouts/AppLayout";
import AuthLayout from "@/app/layouts/AuthLayout";
import HomePage from "@/app/pages/HomePage";
import NotFoundPage from "@/app/pages/NotFoundPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import ProfilePage from "@/features/profile/pages/ProfilePage";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public pages: only for visitors who are NOT logged in. */}
      <Route element={<RedirectIfAuthenticated />}>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>
      </Route>

      {/* Private pages: only for logged-in users. */}
      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
