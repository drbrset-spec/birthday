import { useState } from "react";
import { chime } from "@/lib/sound";
import { Chapter, Sparkle } from "./shared";

const NOTES = [
  "The way you say he hee after doing something mischievous.",
  "How you care about people, even when you have a hundred things on your mind.",
  "Your adorable chid chid moments when things don't go your way.",
  "How you forget things almost as quickly as you remember them.",
  "How you can go from being angry to the sweetest person in a matter of seconds.",
  "That little heart of yours that cares more than it sometimes should.",
];

const TILTS = ["", "-rotate-1", "", "", "rotate-1", ""];

export function Notes() {
  const [open, setOpen] = useState<boolean[]>(NOTES.map(() => false));
  const flip = (i: number) => {
    chime(open[i] ? 420 : 600 + i * 40);
    setOpen((o) => o.map((v, n) => (n === i ? !v : v)));
  };

  return (
    <Chapter id="notes" number="05" label="In case you forget" title="Little things that make you" accent="special." className="bg-notes">
      <ul className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {NOTES.map((note, i) => (
          <li key={i} className={`[perspective:1200px] ${TILTS[i] ?? ""}`}>
            <button
              type="button"
              onClick={() => flip(i)}
              aria-pressed={open[i] ?? false}
              className={`relative block h-64 w-full text-left transition-transform duration-700 preserve-3d ${open[i] ? "flip-y" : ""}`}
            >
              <span className="absolute inset-0 flex flex-col justify-between bg-paper p-8 backface-hidden">
                <span className="font-script text-xl italic text-rose-deep">0{i + 1}</span>
                <Sparkle className="h-5 w-5 text-rose-deep" />
                <span className="font-script text-3xl italic text-ink">tap to unfold</span>
              </span>
              <span
                className="absolute inset-0 flex flex-col justify-between bg-cream p-8 backface-hidden flip-y"
                aria-hidden={!open[i]}
              >
                <span className="font-script text-xl italic text-gold">0{i + 1}</span>
                <span className="font-script text-2xl leading-snug text-ink">{note}</span>
                <span className="eyebrow text-ink/40">tap to fold</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}
