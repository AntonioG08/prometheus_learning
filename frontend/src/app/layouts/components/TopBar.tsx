// Top bar from the POC mockup: search (mock), notifications (mock) and the user's initials.
import { useAuth } from "@/features/auth/hooks/useAuth";
import { BellIcon, SearchIcon } from "@/shared/ui/icons";
import { initials } from "@/shared/user";

export default function TopBar() {
  const { user } = useAuth();

  return (
    <header className="flex items-center gap-6">
      <label className="relative w-full max-w-[580px]">
        <span className="sr-only">Buscar</span>
        <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-indigo-900/70" />
        <input
          type="search"
          placeholder="Buscar cursos, temas o instituciones..."
          className="h-11 w-full rounded-full border border-indigo-100 bg-white pr-5 pl-12 text-[15px] text-slate-800 shadow-sm shadow-indigo-900/5 outline-none placeholder:text-indigo-950/60 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
        />
      </label>
      <div className="ml-auto flex items-center gap-6">
        <button type="button" aria-label="Notificaciones" className="relative text-slate-800">
          <BellIcon className="h-7 w-7" />
          <span className="absolute -top-1.5 -right-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white ring-2 ring-[#f6f7fe]">
            3
          </span>
        </button>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1b1f45] text-[15px] font-semibold text-white">
          {initials(user)}
        </span>
      </div>
    </header>
  );
}
