import { Volume2, VolumeX } from "lucide-react";
import { Sparkle } from "./shared";

export function Header({
  progress,
  onDark,
  soundOn,
  onToggleSound,
}: {
  progress: number;
  onDark: boolean;
  soundOn: boolean;
  onToggleSound: () => void;
}) {
  const tone = onDark ? "text-cream border-cream/30" : "text-ink/60 border-ink/20";
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className="h-[3px] bg-gold transition-[width] duration-150"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-label="Story progress"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />
      <div className="flex items-center justify-between px-6 py-6 md:px-10">
        <a
          href="#top"
          className={`pointer-events-auto flex items-center gap-4 eyebrow transition-colors ${tone}`}
        >
          <Sparkle className="h-4 w-4 text-gold" />
          For Bhumi
        </a>
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          className={`pointer-events-auto flex items-center gap-3 rounded-full border px-5 py-3 eyebrow backdrop-blur-sm transition-colors hover:border-gold hover:text-gold ${tone}`}
        >
          {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          {soundOn ? "Sound on" : "Sound off"}
        </button>
      </div>
    </header>
  );
}
