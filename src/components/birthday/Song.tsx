import { useEffect, useRef, useState } from "react";
import { Heart, Music, Pause, Play } from "lucide-react";
import { bundledSong } from "@/lib/media";
import { song } from "@/media/content";
import { Chapter } from "./shared";

function clock(s: number) {
  if (!Number.isFinite(s)) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

export function Song({ muted }: { muted: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string | null>(bundledSong?.src ?? null);
  const [fileName, setFileName] = useState(bundledSong?.fileName ?? "");
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => () => {
    if (src?.startsWith("blob:")) URL.revokeObjectURL(src);
  }, [src]);

  const load = (file: File | undefined) => {
    if (!file) return;
    setSrc(URL.createObjectURL(file));
    setFileName(file.name);
    setPlaying(false);
    setTime(0);
    setDuration(0);
  };

  const toggle = () => {
    const el = audio.current;
    if (!src || !el) {
      input.current?.click();
      return;
    }
    if (el.paused) void el.play();
    else el.pause();
  };

  return (
    <Chapter id="song" number="04" label="Press play" title="A song for" accent="your orbit." className="bg-song">
      <div className="mt-20 grid items-center gap-12 bg-cream p-8 shadow-soft md:grid-cols-[auto_minmax(0,1fr)] md:gap-16 md:p-16">
        <div className={`mx-auto flex h-64 w-64 items-center justify-center rounded-full vinyl md:h-72 md:w-72 ${playing ? "animate-vinyl" : ""}`}>
          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-rose text-cream">
            <span className="font-display text-3xl">B</span>
            <Heart className="h-3.5 w-3.5" />
          </div>
        </div>

        <div className="min-w-0">
          <p className="eyebrow text-gold">Dedicated to you</p>
          <h3 className="mt-6 font-display text-5xl tracking-tight text-ink md:text-6xl">{song.title}</h3>
          <p className="mt-3 font-light text-ink/60">{song.artist}</p>

          <div className="mt-8 flex items-center gap-5">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause song" : "Play song"}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-rose-deep text-cream transition hover:bg-rose"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
            </button>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={time}
              disabled={!src}
              aria-label="Song position"
              onChange={(e) => {
                const t = Number(e.target.value);
                setTime(t);
                if (audio.current) audio.current.currentTime = t;
              }}
              className="h-1 min-w-0 flex-1 cursor-pointer accent-rose-deep disabled:cursor-not-allowed disabled:opacity-40"
            />
            <span className="shrink-0 text-xs font-light text-ink/50">
              {src ? `${clock(time)} / ${clock(duration)}` : "add audio"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => input.current?.click()}
            className="mt-8 flex items-center gap-3 eyebrow text-rose-deep transition-colors hover:text-ink"
          >
            <Music className="h-4 w-4" /> {src ? "Change song file" : "Load authorized song file"}
          </button>
          {fileName && <p className="mt-3 truncate text-xs font-light text-ink/50">Loaded: {fileName}</p>}
          <input
            ref={input}
            type="file"
            accept="audio/*"
            className="sr-only"
            aria-label="Choose a song file"
            onChange={(e) => {
              load(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          {src && (
            <audio
              ref={audio}
              src={src}
              preload="none"
              muted={muted}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onDurationChange={(e) => setDuration(e.currentTarget.duration)}
            />
          )}
        </div>
      </div>
    </Chapter>
  );
}
