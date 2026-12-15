export type HeroVideoPolicy = "autoplay" | "tap-to-play" | "poster-only";

export interface HeroVideoEnv {
  prefersReducedMotion: boolean;
  saveData: boolean;
  effectiveType?: string;
}

const SLOW_CONNECTIONS = ["slow-2g", "2g"];

/**
 * Decides what the hero clip may do for this visitor.
 * - poster-only: they asked for reduced motion, so nothing moves.
 * - tap-to-play: data saver or a very slow connection, so they choose whether to spend the data.
 * - autoplay: everyone else.
 */
export function getHeroVideoPolicy(env: HeroVideoEnv): HeroVideoPolicy {
  if (env.prefersReducedMotion) return "poster-only";
  if (env.saveData || SLOW_CONNECTIONS.includes(env.effectiveType ?? "")) return "tap-to-play";
  return "autoplay";
}

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
};

/** Reads the visitor's settings in the browser. Safe where matchMedia or connection is missing. */
export function readHeroVideoEnv(): HeroVideoEnv {
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = (navigator as NavigatorWithConnection).connection;

  return {
    prefersReducedMotion,
    saveData: Boolean(connection?.saveData),
    effectiveType: connection?.effectiveType
  };
}
