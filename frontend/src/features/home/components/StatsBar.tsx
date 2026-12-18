// Bottom stats strip (mock numbers for the POC) with the "Tu progreso" panel.
import {
  ArrowRightIcon,
  AwardIcon,
  ClockIcon,
  GraduationCapIcon,
  TrendIcon,
} from "@/shared/ui/icons";

type StatsBarProps = {
  totalCourses: number;
  certificates: number;
  learningHours: number;
};

export default function StatsBar({ totalCourses, certificates, learningHours }: StatsBarProps) {
  const stats = [
    { icon: GraduationCapIcon, value: totalCourses, label: "Cursos en total" },
    { icon: AwardIcon, value: certificates, label: "Certificados obtenidos" },
    { icon: ClockIcon, value: `${learningHours}h`, label: "Tiempo de aprendizaje" },
  ];

  return (
    <section className="grid overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-sm shadow-indigo-900/5 lg:grid-cols-[1fr_1fr_1fr_1.75fr]">
      {stats.map(({ icon: Icon, value, label }, index) => (
        <div key={label} className="flex items-center gap-4 px-6 py-3.5">
          {index > 0 && (
            <span aria-hidden="true" className="-ml-6 hidden h-11 w-px bg-indigo-100 lg:block" />
          )}
          <Icon className="h-9 w-9 shrink-0 text-[#2b2f6b]" />
          <div className="whitespace-nowrap">
            <p className="text-2xl font-bold text-[#141836]">{value}</p>
            <p className="text-[15px] text-indigo-950/70">{label}</p>
          </div>
        </div>
      ))}
      <div className="relative flex items-center gap-3.5 overflow-hidden bg-gradient-to-r from-[#eceefe] to-[#d9dcfb] py-3.5 pr-4 pl-6">
        <div
          aria-hidden="true"
          className="absolute -top-16 right-10 h-40 w-40 rounded-full border-[24px] border-white/30"
        />
        <TrendIcon className="relative h-9 w-9 shrink-0 text-[#2b2f6b]" />
        <div className="relative whitespace-nowrap">
          <p className="text-lg font-bold text-[#141836]">Tu progreso</p>
          <p className="text-[15px] text-indigo-950/70">¡Vas muy bien!</p>
        </div>
        <button
          type="button"
          className="relative ml-auto inline-flex shrink-0 items-center gap-2 rounded-full whitespace-nowrap bg-white/80 px-4 py-2.5 text-[13px] font-semibold text-[#1e1b4b] shadow-sm transition hover:bg-white"
        >
          Ver estadísticas
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
