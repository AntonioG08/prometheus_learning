// An institution logo inside a rounded white tile with a soft bevel and shadow,
// so logos with white backgrounds look intentional on any surface.
// While the logo file is missing, the tile shows the initials instead.
import SmartImage from "@/shared/ui/SmartImage";

type LogoBadgeProps = {
  src: string;
  name: string;
  size?: "sm" | "lg";
};

const sizes = {
  sm: { tile: "h-8 w-8 rounded-lg p-1", text: "text-[10px]" },
  lg: { tile: "h-12 w-12 rounded-xl p-1.5", text: "text-sm" },
};

// Bevel: light top edge + darker bottom edge (inset), plus a drop shadow.
const bevel =
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-2px_0_rgba(15,23,42,0.10),0_3px_8px_rgba(15,23,42,0.28)]";

export default function LogoBadge({ src, name, size = "lg" }: LogoBadgeProps) {
  const { tile, text } = sizes[size];

  return (
    <span
      className={`${tile} ${bevel} flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-b from-white to-slate-100 ring-1 ring-black/5`}
    >
      <SmartImage
        src={src}
        alt={`Logo de ${name}`}
        className="h-full w-full object-contain"
        fallback={
          <span className={`${text} font-bold text-indigo-600`}>
            {name.slice(0, 2).toUpperCase()}
          </span>
        }
      />
    </span>
  );
}
