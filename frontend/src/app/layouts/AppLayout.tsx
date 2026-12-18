// Frame for the private pages: top bar with navigation and logout, page below.
import { NavLink, Outlet } from "react-router";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useLogout } from "@/features/auth/hooks/useLogout";
import Button from "@/shared/ui/Button";
import { LogoutIcon } from "@/shared/ui/icons";
import Logo from "@/shared/ui/Logo";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/profile", label: "Mi perfil" },
];

export default function AppLayout() {
  const { user } = useAuth();
  const { logout, isLoggingOut } = useLogout();

  return (
    <div className="min-h-screen bg-[#f3f4fd]">
      <header className="bg-gradient-to-r from-[#0b1035] via-brand-900 to-[#2a1660] text-white">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
          <Logo tone="light" />
          <div className="flex gap-6">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-amber-400"
                    : "text-indigo-200 transition hover:text-white"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-3">
            {user && <span className="hidden text-sm text-indigo-200 sm:inline">{user.email}</span>}
            <Button
              variant="ghost"
              onClick={logout}
              isLoading={isLoggingOut}
              loadingText="Saliendo..."
              className="h-10 border border-white/20 text-sm"
            >
              <LogoutIcon className="h-[18px] w-[18px]" />
              Cerrar sesión
            </Button>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
