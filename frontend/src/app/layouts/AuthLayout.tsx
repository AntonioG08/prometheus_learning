// Frame for the public pages (login, register): a split card.
// Left: brand panel over the animated liquid background (hidden on small screens).
// Right: the page itself (the Outlet).
import { Outlet } from "react-router";

import { ChartIcon, ChatIcon, PlayIcon } from "@/shared/ui/icons";
import LiquidBackground from "@/shared/ui/LiquidBackground";
import Logo from "@/shared/ui/Logo";

const highlights = [
  { icon: PlayIcon, text: "Cursos creados por expertos e instituciones de México" },
  { icon: ChatIcon, text: "Practica conversaciones reales con IA, guiadas por tu profesor" },
  { icon: ChartIcon, text: "Retroalimentación y seguimiento de tu progreso" },
];

export default function AuthLayout() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f3f4fd] p-4 sm:p-8">
      {/* Soft shapes on the page background, like the mockup. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-indigo-200/50 blur-3xl" />
        <div className="absolute -right-40 -bottom-40 h-[30rem] w-[30rem] rounded-full bg-violet-200/50 blur-3xl" />
      </div>

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-indigo-900/15 lg:grid-cols-2">
        <section className="relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex">
          <LiquidBackground />

          <div className="relative">
            <Logo tone="light" showTagline />
          </div>

          <div className="relative my-12">
            <h1 className="text-4xl leading-tight font-extrabold tracking-tight xl:text-[2.75rem]">
              Tu universo
              <br />
              de aprendizaje,
              <br />
              <span className="text-indigo-300">en un solo lugar.</span>
            </h1>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-indigo-100/90">
              Accede a cursos de profesores expertos y lleva tu conocimiento a la práctica con
              escenarios guiados por inteligencia artificial.
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 backdrop-blur-sm">
                    <Icon className="h-5 w-5 text-indigo-100" />
                  </span>
                  <span className="text-sm text-indigo-50">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="relative text-xs text-indigo-200/80">
            Prueba de concepto. Próximamente: universidades e instituciones aliadas.
          </p>
        </section>

        <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:py-14">
          <div className="mb-8 lg:hidden">
            <Logo showTagline />
          </div>
          <Outlet />
        </section>
      </div>
    </main>
  );
}
