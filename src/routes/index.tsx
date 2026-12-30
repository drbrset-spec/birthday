import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Cake } from "@/components/birthday/Cake";
import { Gallery } from "@/components/birthday/Gallery";
import { Header } from "@/components/birthday/Header";
import { Hero } from "@/components/birthday/Hero";
import { Letter } from "@/components/birthday/Letter";
import { Notes } from "@/components/birthday/Notes";
import { Sky } from "@/components/birthday/Sky";
import { Song } from "@/components/birthday/Song";
import { setSoundEnabled } from "@/lib/sound";

const TITLE = "For Bhumi";
const DESCRIPTION =
  "A birthday story for Bhumi: wishes to make, a letter to open, a gallery of memories, a song and a sky full of stars.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [soundOn, setSoundOn] = useState(true);
  const [progress, setProgress] = useState(0);
  const [onDark, setOnDark] = useState(true);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      setOnDark(window.scrollY < window.innerHeight - 80);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const toggleSound = () => {
    setSoundOn((on) => {
      setSoundEnabled(!on);
      return !on;
    });
  };

  return (
    <main>
      <Header progress={progress} onDark={onDark} soundOn={soundOn} onToggleSound={toggleSound} />
      <Hero />
      <Cake />
      <Letter />
      <Gallery />
      <Song muted={!soundOn} />
      <Notes />
      <Sky />
    </main>
  );
}
