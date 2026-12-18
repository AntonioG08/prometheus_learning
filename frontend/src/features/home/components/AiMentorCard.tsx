// "Mi Asistente de IA": the mentor robot, its greeting and the featured practice scenarios.
import MentorRobot from "@/features/ai-mentor/components/MentorRobot";
import type { PracticeScenario } from "@/features/ai-mentor/types";
import CardHeader from "@/features/home/components/CardHeader";
import { ArrowRightIcon, PlayFilledIcon, RobotChipIcon, SparklesIcon } from "@/shared/ui/icons";
import SmartImage from "@/shared/ui/SmartImage";

// The photo fades into the card from left to right.
const imageFade = {
  maskImage: "linear-gradient(to right, transparent 0%, black 45%)",
  WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 45%)",
};

function ScenarioCard({ scenario }: { scenario: PracticeScenario }) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-r from-[#f1f2fe] to-[#e9ebfd]">
      <div className="absolute inset-y-0 right-0 w-[48%]" style={imageFade}>
        <SmartImage
          src={scenario.imageUrl}
          alt=""
          className="h-full w-full object-cover object-center"
          fallback={
            <div className="h-full w-full bg-gradient-to-br from-indigo-200 via-violet-200 to-sky-200" />
          }
        />
      </div>
      <div className="relative w-[56%] max-w-[330px] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
          <RobotChipIcon className="h-3.5 w-3.5" />
          Escenario interactivo
        </span>
        <h3 className="mt-1 text-lg leading-snug font-bold text-[#141836]">{scenario.title}</h3>
        <p className="mt-0.5 text-sm leading-snug text-indigo-900/75">{scenario.description}</p>
        <button
          type="button"
          className="mt-2 inline-flex items-center gap-2.5 rounded-full bg-indigo-200/70 px-5 py-1.5 text-sm font-semibold whitespace-nowrap text-[#1e1b4b] transition hover:bg-indigo-200"
        >
          <PlayFilledIcon className="h-4 w-4 text-brand-600" />
          Iniciar práctica
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}

type AiMentorCardProps = {
  firstName: string;
  scenarios: PracticeScenario[];
};

export default function AiMentorCard({ firstName, scenarios }: AiMentorCardProps) {
  return (
    <section className="rounded-3xl border border-indigo-100 bg-white px-5 pt-5 pb-4 shadow-sm shadow-indigo-900/5">
      <CardHeader
        icon={<SparklesIcon className="h-11 w-11 shrink-0 text-indigo-500" />}
        title="Mi Asistente de IA"
        subtitle="Aprende con tu mentor virtual"
        actionLabel="Explorar todos"
      />

      <div className="mt-1 flex items-center gap-3">
        <MentorRobot className="h-[104px] w-[116px] shrink-0" />
        <div className="relative rounded-3xl bg-[#eef0fd] px-5 py-3 text-base leading-snug text-[#141836]">
          <span
            aria-hidden="true"
            className="absolute top-1/2 -left-2 h-5 w-5 -translate-y-1/2 rotate-45 rounded-sm bg-[#eef0fd]"
          />
          ¡Hola, {firstName}!
          <br />
          ¿En qué te gustaría
          <br />
          aprender hoy?
        </div>
      </div>

      <div className="mt-2 space-y-2.5">
        {scenarios.map((scenario) => (
          <ScenarioCard key={scenario.id} scenario={scenario} />
        ))}
      </div>
    </section>
  );
}
