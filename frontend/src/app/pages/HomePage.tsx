// Landing page after login. Placeholder until the courses and practice scenarios exist.
import { Link } from "react-router";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useLogout } from "@/features/auth/hooks/useLogout";
import Button from "@/shared/ui/Button";
import { LogoutIcon, UserIcon } from "@/shared/ui/icons";

export default function HomePage() {
  const { user } = useAuth();
  const { logout, isLoggingOut } = useLogout();

  return (
    <section className="rounded-3xl bg-white p-10 shadow-xl shadow-indigo-900/5">
      <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">Inicio</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900">
        Hola, {user?.first_name ?? "bienvenido"}
      </h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Bienvenido a Prometheus. Muy pronto aquí vivirán tus cursos y tus escenarios de práctica con
        inteligencia artificial.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/profile"
          className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-[15px] font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <UserIcon className="h-[18px] w-[18px]" />
          Ver mi perfil
        </Link>
        <Button onClick={logout} isLoading={isLoggingOut} loadingText="Saliendo...">
          <LogoutIcon className="h-[18px] w-[18px]" />
          Cerrar sesión
        </Button>
      </div>
    </section>
  );
}
