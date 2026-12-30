import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { chime } from "@/lib/sound";
import { Chapter, Sparkle } from "./shared";

const WISHES = [
  "May every morning find you smiling before you even know why.",
  "May the things you dream of quietly come looking for you.",
  "May you always be loved the way you love everyone else.",
];

export function Cake() {
  const [blown, setBlown] = useState<boolean[]>([false, false, false]);
  const [last, setLast] = useState<number | null>(null);
  const count = blown.filter(Boolean).length;

  const blow = (i: number) => {
    if (blown[i]) return;
    chime(520 + i * 130);
    setBlown((b) => b.map((v, n) => (n === i ? true : v)));
    setLast(i);
  };
  const relight = () => {
    setBlown([false, false, false]);
    setLast(null);
  };

  return (
    <Chapter id="wish" number="01" label="Make a wish" title="Today is a little more" accent="golden." className="bg-wish">
      <div className="mt-20 grid items-center gap-16 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-center gap-6 text-ink" aria-hidden="true">
            <Sparkle className="h-3 w-3" />·<Sparkle className="h-3 w-3 text-gold" />·<Sparkle className="h-3 w-3" />
          </div>
          <div className="relative mt-6 px-6 pt-24">
            <div className="absolute inset-x-0 top-0 flex justify-center gap-12">
              {blown.map((out, i) => (
                <div key={i} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => blow(i)}
                    aria-label={out ? `Flame ${i + 1} blown out` : `Blow out flame ${i + 1}`}
                    aria-pressed={out}
                    className="relative flex h-10 w-10 items-end justify-center rounded-full"
                  >
                    {out ? (
                      <span key="smoke" className="h-3 w-3 rounded-full bg-ink/30 animate-smoke" />
                    ) : (
                      <span className="h-5 w-3.5 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gold shadow-glow animate-flicker" />
                    )}
                  </button>
                  <span className="h-20 w-3.5 rounded-sm candle-stripes" />
                </div>
              ))}
            </div>
            <div className="relative">
              <div className="relative z-10 h-12 rounded-[100%] bg-blush" />
              <div className="-mt-6 h-44 rounded-b-[2.5rem] bg-cake" />
              <div className="absolute inset-x-4 top-6 z-10 flex h-16 items-center justify-center gap-5 rounded-b-[3rem] bg-cream text-gold">
                <Sparkle className="h-3 w-3" />✿<Sparkle className="h-3 w-3" />
              </div>
            </div>
            <div className="-mt-4 h-8 rounded-[100%] bg-rose/25" />
          </div>
          <p className="mt-8 text-center eyebrow text-rose-deep" aria-live="polite">
            {count === 3 ? "All three wishes are on their way" : "Tap each flame to make a wish"}
          </p>
          <p className="mt-4 min-h-16 text-center font-script text-2xl italic text-ink/80" aria-live="polite">
            {last !== null ? WISHES[last] : ""}
          </p>
          {count > 0 && (
            <div className="text-center">
              <button type="button" onClick={relight} className="eyebrow text-ink/50 underline-offset-4 hover:text-rose-deep hover:underline">
                Light them again
              </button>
            </div>
          )}
        </div>

        <div>
          <p className="eyebrow text-gold">
            {count === 0 ? "Three wishes waiting" : count === 3 ? "Every wish made" : `${3 - count} of three wishes waiting`}
          </p>
          <h3 className="mt-8 font-display text-4xl leading-none tracking-tighter text-ink md:text-5xl">
            Today isn't just another day.
          </h3>
          <p className="mt-8 text-lg font-light leading-loose text-ink/60">
            Today is the day someone wonderful came into this world. Make a wish — you deserve every beautiful thing this world has to offer.
          </p>
          <a href="#letter" className="mt-8 inline-flex items-center gap-4 eyebrow text-rose-deep transition-colors hover:text-ink">
            Continue the story <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </Chapter>
  );
}
