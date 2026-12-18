// Bottom of the sidebar: avatar + name. Click opens a small menu (Mi perfil, Cerrar sesión).
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { images } from "@/shared/images";
import { ChevronDownIcon, LogoutIcon, UserIcon } from "@/shared/ui/icons";
import SmartImage from "@/shared/ui/SmartImage";
import { displayName, initials } from "@/shared/user";

export default function UserMenu() {
  const { user } = useAuth();
  const { logout, isLoggingOut } = useLogout();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when clicking anywhere outside the menu.
  useEffect(() => {
    if (!open) {
      return;
    }
    const onClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      {open && (
        <div className="absolute right-0 bottom-full left-0 mb-2 overflow-hidden rounded-2xl border border-white/10 bg-[#262a5c] p-1.5 shadow-2xl">
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-indigo-100 hover:bg-white/10"
          >
            <UserIcon className="h-[18px] w-[18px]" />
            Mi perfil
          </Link>
          <button
            type="button"
            onClick={logout}
            disabled={isLoggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-indigo-100 hover:bg-white/10 disabled:opacity-60"
          >
            <LogoutIcon className="h-[18px] w-[18px]" />
            {isLoggingOut ? "Saliendo..." : "Cerrar sesión"}
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 rounded-2xl p-1.5 text-left transition hover:bg-white/5"
      >
        <SmartImage
          src={images.users.avatar}
          alt=""
          className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-white/20"
          fallback={
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 text-sm font-bold text-white ring-2 ring-white/20">
              {initials(user)}
            </span>
          }
        />
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-white">
          {displayName(user)}
        </span>
        <ChevronDownIcon
          className={`h-4 w-4 text-indigo-200 transition ${open ? "rotate-180" : ""}`}
        />
      </button>
    </div>
  );
}
