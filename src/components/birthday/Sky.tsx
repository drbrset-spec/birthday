
import { useState } from "react";
import { chime, seeded } from "@/lib/sound";
import { Chapter, Sparkle } from "./shared";

const WISHES = [
  "May you laugh until your cheeks hurt.",
  "May this year be gentle with you.",
  "May you find flowers in unexpected places.",
  "May every door you knock on open wide.",
  "May you sleep well and wake up excited.",
  "May the people you love stay close.",
  "May you be proud of who you are becoming.",
  "May you always have a reason to dance.",
  "May your heart always find reasons to smile.",
  "May your dreams slowly turn into beautiful realities.",
  "May life surprise you in the sweetest ways.",
  "May you never run out of reasons to believe in yourself.",
  "May every little moment become a lovely memory.",
  "May you find happiness in the smallest things.",
  "May you always be surrounded by genuine love.",
  "May your worries become smaller and your smiles bigger.",
  "May you have the courage to chase everything you dream of.",
  "May every new chapter bring something beautiful.",
  "May you never lose the magic that makes you you.",
  "May your days be filled with warmth and unexpected joy.",
  "May you always feel loved, appreciated, and understood.",
  "May the universe bring you things your heart has been wishing for.",
  "May you grow, glow, and become everything you wish to be.",
  "And above all, may you always have a beautiful reason to be happy."
];

const STARS = Array.from({ length: 24 }, (_, i) => ({
  left: 4 + seeded(i, 11) * 90,
  top: 5 + seeded(i, 12) * 86,
  delay: seeded(i, 13) * 3,
  wish: WISHES[i],
}));

export function Sky() {
  const [active, setActive] = useState<number | null>(null);
  const [found, setFound] = useState<Set<number>>(new Set());

  const star = active === null ? undefined : STARS[active];

  const tap = (i: number) => {
    chime(500 + (i % 8) * 70);
    setActive(i);
    setFound((f) => new Set(f).add(i));
  };

  return (
    <Chapter
      id="sky"
      number="06"
      label="Look up"
      title="A sky full of"
      accent="wishes."
      className="bg-cream"
    >
      <div className="relative mt-20 h-[36rem] overflow-hidden bg-sky">

        <div
          className="absolute right-[10%] top-[12%] h-36 w-36 rounded-full bg-paper shadow-glow"
          aria-hidden="true"
        >
          <div className="absolute -top-3 left-9 h-36 w-36 rounded-full bg-night" />
        </div>

        {[18, 72].map((left, i) => (
          <span
            key={left}
            aria-hidden="true"
            className="absolute bottom-0 h-12 w-7 rounded-full border border-rose bg-night shadow-glow animate-lantern"
            style={{
              left: `${left}%`,
              animationDelay: `${i * 6}s`,
            }}
          />
        ))}

        {STARS.map((s, i) => (
          <button
            key={i}
            type="button"
            onClick={() => tap(i)}
            aria-label={`Star ${i + 1}`}
            aria-pressed={active === i}
            className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform hover:scale-150"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
            }}
          >
            <Sparkle
              className={`animate-twinkle ${
                active === i
                  ? "h-6 w-6 text-rose"
                  : found.has(i)
                  ? "h-4 w-4 text-rose"
                  : "h-3 w-3 text-gold"
              }`}
            />
          </button>
        ))}

        <div className="pointer-events-none absolute inset-x-6 bottom-16 text-center" aria-live="polite">
          <p
            key={active ?? "idle"}
            className="font-script text-4xl italic text-cream animate-rise-in md:text-5xl"
          >
            {star ? star.wish : "Tap a star to reveal a wish"}
          </p>

          <p className="mt-4 eyebrow text-cream/50">
            {found.size} of {STARS.length} stars found
          </p>
        </div>
      </div>

      <div className="mt-24 text-center">
        <p className="font-display text-4xl tracking-tighter text-ink md:text-6xl">
          Happy birthday, <em className="text-rose-deep">Bhumi.</em>
        </p>

        <a
          href="#top"
          className="mt-8 inline-block eyebrow text-rose-deep transition-colors hover:text-ink"
        >
          Read it all again
        </a>
      </div>
    </Chapter>
  );
}
