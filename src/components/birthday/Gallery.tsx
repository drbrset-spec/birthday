import { useEffect, useRef, useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { chime } from "@/lib/sound";
import { galleryItems, kindOf, type MediaItem } from "@/lib/media";
import { Chapter } from "./shared";

const TILTS = ["-rotate-2", "rotate-0", "rotate-1", "rotate-2", "-rotate-1"];

export function Gallery() {
  const [memories, setMemories] = useState<MediaItem[]>(galleryItems);
  const input = useRef<HTMLInputElement>(null);
  const created = useRef<string[]>([]);

  useEffect(() => {
    const urls = created.current;
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, []);

  const add = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files)
      .filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"))
      .map((f) => {
        const src = URL.createObjectURL(f);
        created.current.push(src);
        return { id: `${f.name}-${f.lastModified}-${src}`, src, caption: "A new memory.", kind: f.type.startsWith("video/") ? ("video" as const) : kindOf(f.name) };
      });
    if (next.length) {
      chime(700);
      setMemories((m) => [...m, ...next]);
    }
  };

  return (
    <Chapter id="gallery" number="03" label="Little proof" title="Our little" accent="gallery." className="bg-cream">
      <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
        <p className="min-w-0 font-script text-2xl italic text-ink/60">
          Every photograph is a tiny doorway back to a beautiful moment.
        </p>
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="flex shrink-0 items-center gap-3 eyebrow text-rose-deep transition-colors hover:text-ink"
        >
          <Upload className="h-4 w-4" /> Add memories
        </button>
        <input
          ref={input}
          type="file"
          accept="image/*,video/*"
          multiple
          className="sr-only"
          aria-label="Choose photos or videos to add"
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {memories.length === 0 ? (
        <p className="mt-20 text-center font-script text-2xl italic text-ink/50">
          The wall is empty — add a memory to begin.
        </p>
      ) : (
        <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {memories.map((m, i) => (
            <li
              key={m.id}
              className={`bg-card p-4 pb-6 shadow-soft transition-transform duration-300 hover:rotate-0 hover:-translate-y-2 ${TILTS[i % TILTS.length] ?? ""}`}
            >
              {m.kind === "video" ? (
                <video
                  src={m.src}
                  controls
                  playsInline
                  loop
                  preload="metadata"
                  aria-label={m.caption}
                  className="aspect-[4/5] w-full bg-ink object-cover"
                />
              ) : (
                <img src={m.src} alt={m.caption} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              )}
              <textarea
                value={m.caption}
                rows={2}
                aria-label="Photo caption"
                onChange={(e) =>
                  setMemories((all) => all.map((x) => (x.id === m.id ? { ...x, caption: e.target.value } : x)))
                }
                className="mt-5 w-full resize-none bg-transparent text-center font-script text-2xl italic text-ink/70 outline-hidden focus:text-ink"
              />
              <div className="flex justify-center">
                <button
                  type="button"
                  aria-label={`Remove ${m.kind}: ${m.caption}`}
                  onClick={() => setMemories((all) => all.filter((x) => x.id !== m.id))}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-blush/50 text-rose-deep transition-colors hover:bg-rose hover:text-cream"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Chapter>
  );
}
