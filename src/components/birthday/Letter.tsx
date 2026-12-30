import { useState } from "react";
import { Heart } from "lucide-react";
import { chime } from "@/lib/sound";
import { Chapter } from "./shared";

export const LETTER_SIGNATURE = " ";

const LETTER = [
  "Dear Bhumi,",
  "I wanted to give you a little reminder of how special you are, even on the days you forget it yourself.",
  "You have this way of caring about people, remembering the smallest things, and making others feel valued. I know you overthink more than you should, sometimes question yourself, and have trusted people who didn't always deserve it. But please never let that change your kind heart.",
  "On your birthday, I hope life gives you the same kindness you so freely give to others. May you find genuine people, worry a little less, laugh a little louder, and never lose that wonderfully crazy side of yours.",
];

export function Letter() {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    chime(open ? 440 : 780);
    setOpen((o) => !o);
  };

  return (
    <Chapter id="letter" number="02" label="A note in the margins" title="A letter, written" accent="just for you." className="bg-letter">
      <div className="mt-24 flex flex-col items-center">
        {!open ? (
          <button
            type="button"
            onClick={toggle}
            aria-label="Open the letter"
            className="group relative h-56 w-80 bg-rose shadow-soft transition-transform duration-300 hover:-translate-y-2 md:h-60 md:w-[22rem]"
          >
            <span className="absolute inset-x-10 bottom-5 top-8 bg-cream" />
            <span
              className="absolute inset-x-0 top-0 h-1/2 bg-blush transition-transform duration-300 group-hover:-translate-y-1"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-rose-deep text-cream">
              <Heart className="h-5 w-5" />
            </span>
          </button>
        ) : (
          <article className="w-full max-w-2xl bg-cream px-8 py-12 shadow-soft animate-rise-in md:px-14 md:py-16">
            {LETTER.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-3xl tracking-tight text-ink"
                    : "mt-6 font-script text-2xl leading-relaxed text-ink/80"
                }
              >
                {p}
              </p>
            ))}
            <p className="mt-10 font-script text-2xl italic text-rose-deep">🌷</p>
            <p className="font-display text-2xl text-ink">{LETTER_SIGNATURE}</p>
            <button type="button" onClick={toggle} className="mt-10 eyebrow text-ink/50 underline-offset-4 hover:text-rose-deep hover:underline">
              Fold the letter back
            </button>
          </article>
        )}
        <p className="mt-10 eyebrow text-rose-deep">{open ? "Read it slowly" : "Tap the envelope to open"}</p>
      </div>
    </Chapter>
  );
}
