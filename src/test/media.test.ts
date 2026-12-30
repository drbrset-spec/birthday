import { describe, expect, it } from "vitest";
import { captionFromFileName, kindOf, toGalleryItems } from "@/lib/media";

describe("gallery folder", () => {
  it("shows every dropped file in file-name order, videos as videos", () => {
    const items = toGalleryItems(
      { "/src/media/gallery/10-trip.mp4": "/b", "/src/media/gallery/2-beach.jpg": "/a" },
      { "2-beach.jpg": "Our beach day." },
    );
    expect(items.map((i) => i.id)).toEqual(["2-beach.jpg", "10-trip.mp4"]);
    expect(items.map((i) => i.kind)).toEqual(["photo", "video"]);
    expect(items[0]?.caption).toBe("Our beach day.");
    expect(items[1]?.caption).toBe("Trip.");
  });

  it("makes a caption from the file name when none is written", () => {
    expect(captionFromFileName("02-our-day_out.jpg")).toBe("Our day out.");
    expect(kindOf("clip.MOV")).toBe("video");
  });
});
