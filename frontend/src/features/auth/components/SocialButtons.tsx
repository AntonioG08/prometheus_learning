// "o continúa con" + the 3 social login buttons. MOCKED: no OAuth in the POC yet.
// Clicking one only reports it through onMock, so the page can show a notice.
import { AtIcon, BriefcaseIcon, InstitutionIcon } from "@/shared/ui/icons";

const providers = [
  { name: "Google", icon: AtIcon },
  { name: "Microsoft", icon: BriefcaseIcon },
  { name: "Mi institución", icon: InstitutionIcon },
];

type SocialButtonsProps = {
  onMock: (feature: string) => void;
};

export default function SocialButtons({ onMock }: SocialButtonsProps) {
  return (
    <div>
      <div className="my-7 flex items-center gap-4 text-sm text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />o continúa con
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {providers.map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            onClick={() => onMock(`Iniciar sesión con ${name}`)}
            className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 text-[13px] font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <Icon className="h-[18px] w-[18px] text-slate-500" />
            <span className="whitespace-nowrap">{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
