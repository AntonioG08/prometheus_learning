// "Prometheus mentor": our own android for the POC (original SVG, no external art).
// White shell, dark visor with glowing eyes, ear pods, and a soft halo behind it.
type MentorRobotProps = {
  className?: string;
};

export default function MentorRobot({ className }: MentorRobotProps) {
  return (
    <svg
      viewBox="0 0 200 180"
      className={className}
      role="img"
      aria-label="Mentor virtual de Prometheus"
    >
      <defs>
        <radialGradient id="mr-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c7d2fe" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#e0e7ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#eef2ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mr-shell" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#eef0f8" />
          <stop offset="100%" stopColor="#c9cfe3" />
        </linearGradient>
        <linearGradient id="mr-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2350" />
          <stop offset="100%" stopColor="#0b0f2a" />
        </linearGradient>
        <linearGradient id="mr-pod" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#3b5bdb" />
        </linearGradient>
        <radialGradient id="mr-eye" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#e0f7ff" />
          <stop offset="45%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </radialGradient>
        <filter id="mr-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <filter id="mr-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#4338ca" floodOpacity="0.18" />
        </filter>
      </defs>

      <circle cx="100" cy="86" r="84" fill="url(#mr-halo)" />

      <g filter="url(#mr-shadow)">
        {/* Shoulders and chest */}
        <path d="M44 180c2-30 24-46 56-46s54 16 56 46Z" fill="url(#mr-shell)" />
        <path
          d="M78 150c6-4 14-6 22-6s16 2 22 6"
          fill="none"
          stroke="#c3c9de"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="100" cy="162" r="6" fill="#60a5fa" />
        <circle cx="100" cy="162" r="9" fill="#60a5fa" opacity="0.3" filter="url(#mr-glow)" />
        {/* Neck */}
        <rect x="86" y="118" width="28" height="20" rx="8" fill="#d5daea" />

        {/* Ear pods */}
        <rect x="34" y="62" width="22" height="46" rx="11" fill="url(#mr-pod)" />
        <rect x="144" y="62" width="22" height="46" rx="11" fill="url(#mr-pod)" />
        <rect x="40" y="72" width="6" height="26" rx="3" fill="#dbeafe" opacity="0.7" />

        {/* Head */}
        <rect x="48" y="30" width="104" height="96" rx="42" fill="url(#mr-shell)" />
        <path
          d="M66 42c10-6 22-8 34-8"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* Visor */}
        <rect x="60" y="56" width="80" height="50" rx="24" fill="url(#mr-visor)" />
        <path
          d="M70 64c8-4 20-5 30-5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.18"
        />

        {/* Eyes */}
        <ellipse
          cx="84"
          cy="81"
          rx="11"
          ry="12"
          fill="#38bdf8"
          opacity="0.75"
          filter="url(#mr-glow)"
        />
        <ellipse
          cx="116"
          cy="81"
          rx="11"
          ry="12"
          fill="#38bdf8"
          opacity="0.75"
          filter="url(#mr-glow)"
        />
        <ellipse cx="84" cy="81" rx="8.5" ry="9.5" fill="url(#mr-eye)" />
        <ellipse cx="116" cy="81" rx="8.5" ry="9.5" fill="url(#mr-eye)" />
        <circle cx="81" cy="77" r="2.4" fill="#ffffff" />
        <circle cx="113" cy="77" r="2.4" fill="#ffffff" />

        {/* Antenna */}
        <rect x="97" y="16" width="6" height="16" rx="3" fill="#c3c9de" />
        <circle cx="100" cy="14" r="6" fill="#f97316" />
        <circle cx="100" cy="14" r="9" fill="#fb923c" opacity="0.45" filter="url(#mr-glow)" />
      </g>
    </svg>
  );
}
