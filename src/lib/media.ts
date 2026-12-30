import { captions } from "@/media/content";

export type MediaKind = "photo" | "video";
export type MediaItem = { id: string; src: string; caption: string; kind: MediaKind };

const VIDEO = /\.(mp4|webm|mov)$/i;

export function kindOf(fileName: string): MediaKind {
  return VIDEO.test(fileName) ? "video" : "photo";
}

/** "02-our-day_out.jpg" -> "Our day out." */
export function captionFromFileName(fileName: string) {
  const words = fileName
    .replace(/\.[^.]+$/, "")
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  if (!words) return "A new memory.";
  return `${words.charAt(0).toUpperCase()}${words.slice(1)}.`;
}

/** Turns a folder listing (path -> url) into gallery items, ordered by file name. */
export function toGalleryItems(files: Record<string, string>, named: Record<string, string>): MediaItem[] {
  return Object.entries(files)
    .map(([path, src]) => {
      const fileName = path.split("/").pop() ?? path;
      return { id: fileName, src, kind: kindOf(fileName), caption: named[fileName] ?? captionFromFileName(fileName) };
    })
    .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
}

const galleryFiles = import.meta.glob<string>("/src/media/gallery/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG,mp4,webm,mov,MP4,MOV}", {
  eager: true,
  query: "?url",
  import: "default",
});

const songFiles = import.meta.glob<string>("/src/media/song/*.{mp3,m4a,wav,ogg,aac,MP3,M4A,WAV}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const galleryItems = toGalleryItems(galleryFiles, captions);

const firstSong = Object.entries(songFiles).sort(([a], [b]) => a.localeCompare(b))[0];
export const bundledSong = firstSong
  ? { src: firstSong[1], fileName: firstSong[0].split("/").pop() ?? "" }
  : null;
