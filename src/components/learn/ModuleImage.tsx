'use client';

import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { findPrompt } from "@/data/imagePrompts";

type Ratio = "1:1" | "4:3" | "3:2" | "16:9" | "3:4";

const aspectClass: Record<Ratio, string> = {
  "1:1": "aspect-square",
  "4:3": "aspect-[4/3]",
  "3:2": "aspect-[3/2]",
  "16:9": "aspect-[16/9]",
  "3:4": "aspect-[3/4]",
};

type Props = {
  /** Slug from src/data/imagePrompts.ts — the file is served from /learn/images/{slug}.png */
  slug: string;
  /** Override the alt text; otherwise the registry's alt is used. */
  alt?: string;
  /** Override the aspect ratio; otherwise the registry's ratio is used. */
  ratio?: Ratio;
  /** Accent colour used on the placeholder so it blends with the module. */
  color?: string;
  className?: string;
  /** Make the card compact — smaller padding and labels. */
  compact?: boolean;
  /** Round only one side (useful for hero images in cards). */
  rounded?: "all" | "top" | "none";
};

/**
 * Renders a learning illustration. When the file exists at
 * /learn/images/{slug}.png it is shown; otherwise a themed placeholder
 * with the alt text and the slug is shown so content still works during
 * development. The slug tells content editors which image to generate.
 */
export default function ModuleImage({
  slug, alt, ratio, color = "#6a3cf0", className = "", compact = false, rounded = "all",
}: Props) {
  const meta = findPrompt(slug);
  const altText = alt ?? meta?.alt ?? "Illustration";
  const aspect = aspectClass[ratio ?? meta?.ratio ?? "4:3"];
  const roundedCls = rounded === "all" ? "rounded-2xl" : rounded === "top" ? "rounded-t-2xl" : "";

  // 'checking' until we know whether the image loads. We render the placeholder
  // from the first paint, and replace it with the image only when it loads.
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const src = meta ? `/learn/images/${slug}.png` : "";

  return (
    <div
      className={`relative overflow-hidden ${state === "loaded" ? "" : "border border-dashed"} ${aspect} ${roundedCls} ${className}`}
      style={{ borderColor: `${color}55`, backgroundColor: `${color}0a` }}
      aria-label={altText}
      role="img"
    >
      {/* Placeholder (always rendered; covered by the image when it loads). */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center text-center ${compact ? "p-3" : "p-5"}`}>
        <span className="grid size-10 place-items-center rounded-xl text-white" style={{ backgroundColor: color }}>
          <ImageIcon size={18} />
        </span>
        <p className={`mt-3 text-balance font-semibold leading-snug ${compact ? "text-xs" : "text-sm"}`} style={{ color }}>
          {altText}
        </p>
        {!compact && meta && (
          <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted/80">
            📸 image: {slug}
          </p>
        )}
      </div>

      {/* Real image on top — hidden until it reports a successful load. */}
      {meta && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={altText}
          onLoad={() => setState("loaded")}
          onError={() => setState("failed")}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-200 ${state === "loaded" ? "opacity-100" : "opacity-0"}`}
          style={{ pointerEvents: state === "loaded" ? "auto" : "none" }}
        />
      )}
    </div>
  );
}
