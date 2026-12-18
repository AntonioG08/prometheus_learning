// Brand mark: a flame (Prometheus brought fire to humanity) + the name.
type LogoProps = {
  tone?: "light" | "dark"; // light text for dark backgrounds, and vice versa
  showTagline?: boolean;
};

export default function Logo({ tone = "dark", showTagline = false }: LogoProps) {
  const nameColor = tone === "light" ? "text-white" : "text-brand-900";
  const taglineColor = tone === "light" ? "text-indigo-200" : "text-slate-500";

  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 shadow-lg shadow-orange-500/30">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 text-white"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.3 2.5c.6 3-1 4.6-2.4 6.2C8.6 10.1 7.5 11.6 7.5 14a4.5 4.5 0 0 0 9 0c0-1.5-.5-2.8-1.3-3.9-.2 1.2-.8 2.1-1.7 2.6.4-3.2-.4-6.6-1.2-10.2Z" />
          <path
            d="M12 21.5a3 3 0 0 1-3-3c0-1.6 1.1-2.6 2.2-3.7.2 1 .7 1.6 1.3 1.9.9-.9 1.4-2 1.5-3.2.7.9 1 1.9 1 3a3 3 0 0 1-3 5Z"
            opacity=".55"
          />
        </svg>
      </span>
      <div className="leading-tight">
        <p className={`text-xl font-extrabold tracking-tight ${nameColor}`}>Prometheus</p>
        {showTagline && <p className={`text-xs ${taglineColor}`}>Aprende. Practica. Domina.</p>}
      </div>
    </div>
  );
}
