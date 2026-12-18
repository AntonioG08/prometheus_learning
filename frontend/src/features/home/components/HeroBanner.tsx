// Greeting banner with soft decorative arcs on the right.
type HeroBannerProps = {
  firstName: string;
};

export default function HeroBanner({ firstName }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#eceefe] via-[#e4e6fd] to-[#d9dcfb] px-9 py-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-24 h-[30rem] w-[30rem] rounded-full border-[56px] border-white/35" />
        <div className="absolute -right-56 -bottom-72 h-[34rem] w-[34rem] rounded-full border-[64px] border-white/30" />
        <div className="absolute top-6 right-64 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
      </div>
      <div className="relative">
        <h1 className="text-[44px] leading-tight font-extrabold tracking-tight text-[#141836]">
          ¡Hola, {firstName}!
        </h1>
        <p className="mt-2 text-[22px] text-[#2b2f6b]">
          Tu universo de aprendizaje, en un solo lugar.
        </p>
      </div>
    </section>
  );
}
