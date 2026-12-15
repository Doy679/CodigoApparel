"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { getHeroVideoPolicy, readHeroVideoEnv } from "@/lib/heroVideoPolicy";

/**
 * poster:  the still image is showing (loading, reduced motion, or nothing playable).
 * playing: the clip has started, so it can be faded in over the poster.
 * blocked: the browser refused autoplay (Low Power Mode, data saver), so offer a play button.
 */
export type HeroVideoStatus = "poster" | "playing" | "blocked";

export function useHeroVideo(videoRef: RefObject<HTMLVideoElement | null>) {
  const [status, setStatus] = useState<HeroVideoStatus>("poster");
  const [isMuted, setIsMuted] = useState(true);
  // True when the clip should run whenever the hero is on screen: autoplay is allowed, or the
  // visitor pressed play.
  const wantsPlayback = useRef(false);
  const isInView = useRef(true);

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    // Old browsers return nothing from play(); the "playing" event covers them.
    const started = video.play() as Promise<void> | undefined;
    started?.then(
      () => setStatus("playing"),
      (error: { name?: string } | undefined) => {
        // Our own pause() interrupted the start. Not a refusal.
        if (error?.name === "AbortError") return;
        // No source this browser can play. A play button would do nothing.
        if (error?.name === "NotSupportedError") {
          setStatus("poster");
          return;
        }
        // Refused (Low Power Mode, autoplay policy). Show the poster and a play button.
        setStatus("blocked");
      }
    );
  }, [videoRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // React leaves the muted attribute out of server HTML, and browsers only autoplay muted
    // video, so set it on the element before asking it to play.
    video.muted = true;
    video.defaultMuted = true;

    const policy = getHeroVideoPolicy(readHeroVideoEnv());
    wantsPlayback.current = policy === "autoplay";

    const syncPlayback = () => {
      const shouldRun =
        wantsPlayback.current && isInView.current && document.visibilityState === "visible";
      if (shouldRun) {
        attemptPlay();
      } else {
        video.pause();
      }
    };

    const handlePlaying = () => setStatus("playing");
    const handleError = () => setStatus("poster");
    video.addEventListener("playing", handlePlaying);
    video.addEventListener("error", handleError);
    document.addEventListener("visibilitychange", syncPlayback);

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry || entry.isIntersecting === isInView.current) return;
        isInView.current = entry.isIntersecting;
        syncPlayback();
      });
      observer.observe(video);
    }

    if (policy === "poster-only") {
      video.pause();
    } else if (policy === "tap-to-play") {
      video.pause();
      queueMicrotask(() => setStatus("blocked"));
    } else if (!video.paused && video.currentTime > 0) {
      // The browser honoured the autoplay attribute before React took over the page.
      queueMicrotask(() => setStatus("playing"));
    } else {
      syncPlayback();
    }

    return () => {
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("error", handleError);
      document.removeEventListener("visibilitychange", syncPlayback);
      observer?.disconnect();
    };
  }, [videoRef, attemptPlay]);

  /** For the play button: the visitor chose to start the clip. */
  const play = useCallback(() => {
    wantsPlayback.current = true;
    attemptPlay();
  }, [attemptPlay]);

  const toggleMuted = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) video.volume = 1;
    setIsMuted(nextMuted);
  }, [videoRef]);

  return { status, isMuted, play, toggleMuted };
}
