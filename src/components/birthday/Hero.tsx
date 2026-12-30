import { ArrowDown, Sparkles } from "lucide-react";
import { chime, seeded } from "@/lib/sound";

const FIREFLIES = Array.from({ length: 26 }, (_, i) => ({
  left: seeded(i, 1) * 100,
  top: seeded(i, 2) * 100,
  delay: seeded(i, 3) * 7,
  size: 3 + seeded(i, 4) * 4,
}));

function Flower() {
  return (
    <svg viewBox="-110 -110 220 220" className="h-full w-full animate-sway" aria-hidden="true">
      <defs>
        <radialGradient id="petal" cx="50%" cy="85%" r="90%">
          <stop offset="0%" stopColor="var(--blush)" />
          <stop offset="45%" stopColor="var(--cream)" />
          <stop offset="100%" stopColor="var(--lilac)" />
        </radialGradient>
        <radialGradient id="heart" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--gold)" />
          <stop offset="100%" stopColor="var(--rose)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d="M0 0 C -52 -22 -58 -92 -8 -100 C 44 -104 52 -30 0 0 Z"
          fill="url(#petal)"
          stroke="var(--blush)"
          strokeWidth="0.6"
        />
      ))}
      <circle r="26" fill="url(#heart)" />
      <circle r="9" fill="var(--gold)" />
    </svg>
  );
}

export function Hero() {
  const open = () => {
    chime(660);
    document.getElementById("wish")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-hero px-6 pb-72 pt-32 md:px-24 md:py-32">
      {FIREFLIES.map((f, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute rounded-full bg-gold animate-drift"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size,
            height: f.size,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}

      <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 md:-bottom-24 md:right-10 md:h-[34rem] md:w-[34rem]">
        <div className="absolute inset-0 rounded-full border border-cream/10" />
        <div className="absolute inset-12 rounded-full border border-cream/10" />
        <div className="absolute inset-x-16 bottom-14 h-16 rounded-[100%] bg-sage/20 blur-2xl" />
        <div className="absolute inset-10 md:inset-16">
          <Flower />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-24 right-[42%] hidden flex-col items-center md:flex" aria-hidden="true">
        <span className="h-5 w-3 rounded-full bg-gold shadow-glow animate-flicker" />
        <span className="mt-1 h-8 w-36 rounded-b-full bg-rose-deep/30" />
      </div>

      <div className="relative max-w-3xl animate-rise-in">
        <p className="eyebrow text-gold">A little birthday story · 06 · 01 · 2027</p>
        <h1 className="mt-8 font-display text-6xl leading-[0.98] tracking-tighter text-cream md:text-8xl">
          For the girl who makes flowers <em className="text-rose">feel ordinary.</em>
        </h1>
        <p className="mt-10 font-script text-2xl leading-snug text-cream/80 md:text-3xl">
          Some flowers make the world beautiful.
          <br />
          But some people make the world feel beautiful.
        </p>
        <p className="mt-8 font-display text-3xl tracking-tight text-cream md:text-4xl">
          Happy birthday, <span className="text-gold">Bhumi ✿</span>
        </p>
        <button
          type="button"
          onClick={open}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-rose px-8 py-5 text-sm tracking-widest text-ink transition hover:bg-blush hover:shadow-glow"
        >
          Open your little surprise <Sparkles className="h-4 w-4" />
        </button>
      </div>

      <a
        href="#wish"
        className="absolute bottom-8 left-6 flex md:left-auto md:right-8 items-center gap-3 eyebrow text-cream/60 transition-colors hover:text-gold"
      >
        Scroll to wander <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}
