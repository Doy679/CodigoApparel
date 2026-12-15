"use client";

import { useRef } from "react";
import Image from "next/image";
import { Play, Volume2, VolumeX } from "lucide-react";
import { useHeroVideo } from "@/hooks/useHeroVideo";

const POSTER = "/hero-poster.jpg";

// Reduced-motion visitors get the poster only, so the browser should not fetch the clip at all.
const SOURCE_MEDIA = "(prefers-reduced-motion: no-preference)";

// The clip is portrait (720x1280). On landscape screens it sits in the centre third, at or below
// its real size, with a product photo either side. Swap in a landscape clip later by removing the
// side panels and the landscape: insets below.
const SIDE_PANELS = [
  { src: "/images/products/C-AW-01.jpg", position: "left-0" },
  { src: "/images/products/C-CBR-03.jpg", position: "right-0" }
];

const MEDIA_BUTTON =
  "absolute bottom-10 left-4 md:left-8 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white/70 backdrop-blur-md transition-all hover:bg-black/40 hover:text-white";

export default function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { status, isMuted, play, toggleMuted } = useHeroVideo(videoRef);
  const isPlaying = status === "playing";

  return (
    <>
      <div className="absolute inset-0 z-0">
        {SIDE_PANELS.map((panel) => (
          <div
            key={panel.src}
            className={`absolute inset-y-0 hidden w-1/3 landscape:block ${panel.position}`}
          >
            <Image src={panel.src} alt="" fill sizes="34vw" className="object-cover" />
          </div>
        ))}

        <div className="absolute inset-0 landscape:left-1/3 landscape:right-1/3">
          {/* Same file as the video poster, so it is downloaded once. */}
          <Image
            src={POSTER}
            alt=""
            fill
            unoptimized
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={POSTER}
            aria-hidden="true"
            tabIndex={-1}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              isPlaying ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src="/hero-clip.mp4" type="video/mp4" media={SOURCE_MEDIA} />
            <source src="/hero-clip.webm" type="video/webm" media={SOURCE_MEDIA} />
          </video>
        </div>

        {/* Keeps the headline and buttons readable over bright frames. */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
      </div>

      {isPlaying && (
        <button
          type="button"
          onClick={toggleMuted}
          className={MEDIA_BUTTON}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      )}
      {status === "blocked" && (
        <button type="button" onClick={play} className={MEDIA_BUTTON} aria-label="Play video">
          <Play size={20} />
        </button>
      )}
    </>
  );
}
