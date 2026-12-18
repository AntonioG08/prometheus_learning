// "Mis cursos": courses grouped by provider, each provider is an accordion.
import { useState } from "react";

import type { Course, Provider } from "@/features/courses/types";
import CardHeader from "@/features/home/components/CardHeader";
import { ChevronDownIcon, InstitutionIcon, PlayFilledIcon, PlayIcon } from "@/shared/ui/icons";
import LogoBadge from "@/shared/ui/LogoBadge";
import SmartImage from "@/shared/ui/SmartImage";

function CourseRow({ course }: { course: Course }) {
  return (
    <li className="flex items-center gap-5 px-4 py-3">
      <SmartImage
        src={course.coverUrl}
        alt=""
        className="h-[78px] w-[136px] shrink-0 rounded-xl bg-white object-contain p-1.5 ring-1 ring-indigo-100"
        fallback={
          <span className="flex h-[78px] w-[136px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f2a6b] via-[#1d4ed8] to-[#38bdf8]">
            <PlayIcon className="h-8 w-8 text-white/80" />
          </span>
        }
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[17px] font-bold text-[#141836]">{course.title}</p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-indigo-950/70">
          <InstitutionIcon className="h-4 w-4" />
          {course.providerName} • {course.hours} h • {course.level}
        </p>
        <div className="mt-2.5 flex items-center gap-4">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-indigo-100">
            <div
              className="h-full rounded-full bg-brand-600"
              style={{ width: `${course.progress}%` }}
            />
          </div>
          <span className="w-10 text-sm font-semibold text-[#141836]">{course.progress}%</span>
        </div>
      </div>
      <button
        type="button"
        aria-label={`Continuar ${course.title}`}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-indigo-100 bg-white text-brand-600 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50"
      >
        <PlayFilledIcon className="ml-0.5 h-5 w-5" />
      </button>
    </li>
  );
}

function ProviderGroup({ provider, defaultOpen }: { provider: Provider; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const count = provider.courses.length;

  return (
    <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-[#f8f8fe]">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="flex w-full items-center gap-5 px-5 py-3.5 text-left"
      >
        <LogoBadge src={provider.logoUrl} name={provider.name} />
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold text-[#141836]">{provider.name}</span>
          <span className="block text-sm text-indigo-950/70">{provider.tagline}</span>
        </span>
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-800">
          {count} {count === 1 ? "curso" : "cursos"}
        </span>
        <ChevronDownIcon
          className={`h-6 w-6 text-indigo-950 transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="divide-y divide-indigo-50 bg-white">
          {provider.courses.map((course) => (
            <CourseRow key={course.id} course={course} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default function MyCoursesCard({ providers }: { providers: Provider[] }) {
  return (
    <section className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-sm shadow-indigo-900/5">
      <CardHeader
        icon={
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-400 to-brand-600 shadow-md shadow-indigo-500/30">
            <PlayFilledIcon className="ml-1 h-6 w-6 text-white" />
          </span>
        }
        title="Mis cursos"
        subtitle="Continúa aprendiendo con las mejores instituciones"
        actionLabel="Ver todos"
      />
      <div className="mt-5 space-y-3.5">
        {providers.map((provider, index) => (
          <ProviderGroup key={provider.id} provider={provider} defaultOpen={index === 0} />
        ))}
      </div>
    </section>
  );
}
