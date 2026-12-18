// The animated "liquid" behind the brand panel. Pure CSS, no libraries:
//   - Blobs: big blurred circles that drift and morph (keyframes in index.css).
//     `mix-blend-screen` makes overlapping colors glow where they meet.
//   - Waves: two SVG waves, 2x wider than the panel, sliding left forever.
//     Each wave image repeats seamlessly, so the loop has no visible jump.
// `motion-safe:` turns the animation off for users who ask their OS for reduced motion.
const WAVE_PATH =
  "M0 60 C 150 20 350 100 500 60 C 650 20 850 100 1000 60 C 1150 20 1350 100 1500 60 C 1650 20 1850 100 2000 60 V 160 H 0 Z";

export default function LiquidBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b1035] via-brand-900 to-[#2a1660]" />

      <div className="absolute -top-24 -left-20 h-96 w-96 rounded-full bg-indigo-500 opacity-60 mix-blend-screen blur-3xl motion-safe:animate-liquid-a" />
      <div className="absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-violet-600 opacity-50 mix-blend-screen blur-3xl motion-safe:animate-liquid-b" />
      <div className="absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-sky-500 opacity-35 mix-blend-screen blur-3xl motion-safe:animate-liquid-c" />
      <div className="absolute top-1/2 left-1/3 h-56 w-56 rounded-full bg-orange-500 opacity-25 mix-blend-screen blur-3xl motion-safe:animate-liquid-d" />

      <div className="absolute inset-x-0 bottom-0 h-44 opacity-80">
        <svg
          viewBox="0 0 2000 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 h-full w-[200%] motion-safe:animate-wave-slow"
        >
          <path d={WAVE_PATH} className="fill-indigo-400/35" />
        </svg>
        <svg
          viewBox="0 0 2000 160"
          preserveAspectRatio="none"
          className="absolute -bottom-4 h-full w-[200%] motion-safe:animate-wave-fast"
        >
          <path d={WAVE_PATH} className="fill-violet-500/35" />
        </svg>
      </div>

      {/* Soft vignette so the text on top always stays readable. */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1035]/70 via-transparent to-[#0b1035]/30" />
    </div>
  );
}
