import { Mail } from "lucide-react";
import type { SocialId } from "@/data/site-links";

interface SocialIconProps {
  id: SocialId;
  size?: number;
}

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
} as const;

/** Monochrome outline icons for the social links. They take the colour of the text around them. */
export default function SocialIcon({ id, size = 18 }: SocialIconProps) {
  if (id === "email") return <Mail size={size} aria-hidden="true" />;

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...STROKE}>
      {id === "facebook" && (
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      )}
      {id === "instagram" && (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </>
      )}
      {id === "tiktok" && <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />}
    </svg>
  );
}
