# Your photos, videos and song

Everything in these folders is shown on the website for everyone. No code needed.

## Gallery (Chapter 03) — `src/media/gallery/`

- Drop photos (`.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`) and videos (`.mp4`, `.webm`, `.mov`) into this folder.
- They appear in alphabetical order, so name them `01-...`, `02-...`, `03-...` to choose the order.
- Delete a file to remove it from the gallery.
- To set the caption under a photo or video, open `src/media/content.ts` and add a line with the exact file name.
  Without a line there, the caption is made from the file name.

## Song (Chapter 04) — `src/media/song/`

- Drop one audio file (`.mp3`, `.m4a`, `.wav`, `.ogg`) into this folder. Only use a song you have the rights to share.
- Change the song title and artist in `src/media/content.ts`.

Keep videos short and small (under about 20 MB) so the page loads quickly.
