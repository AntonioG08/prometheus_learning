// Dark navy sidebar from the POC mockup. Only "Inicio" navigates for now;
// the other entries are part of the mockup to show the vision.
import { NavLink } from "react-router";

import UserMenu from "@/app/layouts/components/UserMenu";
import { learningSpaces } from "@/features/courses/mocks";
import {
  ArrowRightIcon,
  AwardIcon,
  CompassIcon,
  HomeIcon,
  InstitutionIcon,
  PlayIcon,
  PlusIcon,
  RocketIcon,
} from "@/shared/ui/icons";
import LogoBadge from "@/shared/ui/LogoBadge";
import Logo from "@/shared/ui/Logo";

const mockNav = [
  { label: "Explorar", icon: CompassIcon },
  { label: "Mis cursos", icon: PlayIcon },
  { label: "Certificados", icon: AwardIcon },
  { label: "Instituciones", icon: InstitutionIcon },
];

const itemBase = "flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition";

export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-[calc(100vh/var(--fit-scale))] w-[216px] shrink-0 flex-col overflow-y-auto bg-gradient-to-b from-[#1d2150] to-[#15183a] px-3 py-5 2xl:w-[248px] 2xl:px-4 lg:flex">
      <div className="px-2">
        <Logo tone="light" />
      </div>

      <nav className="mt-7 space-y-0.5">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${itemBase} ${isActive ? "bg-indigo-500/45 font-semibold text-white shadow-lg shadow-indigo-950/30" : "text-indigo-100/90 hover:bg-white/5"}`
          }
        >
          <HomeIcon className="h-[22px] w-[22px]" />
          Inicio
        </NavLink>
        {mockNav.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className={`${itemBase} text-indigo-100/90 hover:bg-white/5`}
          >
            <Icon className="h-[22px] w-[22px]" />
            {label}
          </button>
        ))}
      </nav>

      <div className="mx-2 my-4 h-px bg-white/10" />

      <p className="px-2 text-sm text-indigo-200/80">Más espacios</p>
      <ul className="mt-2 space-y-0.5">
        {learningSpaces.map((space) => (
          <li key={space.id}>
            <button
              type="button"
              className={`${itemBase} py-2 text-indigo-100/90 hover:bg-white/5`}
            >
              <LogoBadge src={space.logoUrl} name={space.name} size="sm" />
              {space.name}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className={`${itemBase} py-1.5 text-sm text-indigo-200/80 hover:bg-white/5`}
          >
            <PlusIcon className="h-4 w-4" />
            Ver más
          </button>
        </li>
      </ul>

      <div className="mt-auto space-y-4 pt-4">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-3.5 shadow-xl shadow-indigo-950/40">
          <RocketIcon className="h-6 w-6 text-white" />
          <p className="mt-2 font-semibold text-white">Sigue aprendiendo</p>
          <p className="mt-1 text-sm leading-snug text-indigo-100">
            Tu futuro empieza
            <br />
            con un solo clic.
          </p>
          <button
            type="button"
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-indigo-400/60 px-3 py-2 text-[13px] font-semibold whitespace-nowrap text-white transition hover:bg-indigo-400/80"
          >
            Explorar cursos
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
        <UserMenu />
      </div>
    </aside>
  );
}
