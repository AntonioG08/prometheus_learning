// Header shared by the two big cards: icon, title, subtitle and a "see all" link.
import type { ReactNode } from "react";

import { ArrowRightIcon } from "@/shared/ui/icons";

type CardHeaderProps = {
  icon: ReactNode;
  title: string;
  subtitle: string;
  actionLabel: string;
};

export default function CardHeader({ icon, title, subtitle, actionLabel }: CardHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      {icon}
      <div className="min-w-0">
        <h2 className="text-[22px] leading-tight font-bold text-[#141836]">{title}</h2>
        <p className="truncate text-sm text-indigo-950/70">{subtitle}</p>
      </div>
      <button
        type="button"
        className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-brand-600 hover:text-brand-700"
      >
        {actionLabel}
        <ArrowRightIcon className="h-5 w-5" />
      </button>
    </div>
  );
}
