import type { Availability } from "@/data/catalogue/types";
import { availabilityLabel, availabilityTone } from "@/data/catalogue/types";

type Props = {
  availability: Availability;
  className?: string;
  size?: "sm" | "md";
};

/**
 * Honest status chip used across every catalogue card. One source of truth
 * for the four states (Available / In development / Coming soon / Planned).
 */
export default function AvailabilityBadge({ availability, className = "", size = "sm" }: Props) {
  const tone = availabilityTone[availability];
  const padding = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold ${padding} ${className}`}
      style={{ backgroundColor: tone.bg, color: tone.fg }}
      aria-label={`Status: ${availabilityLabel[availability]}`}
    >
      <span aria-hidden className="inline-block size-1.5 rounded-full" style={{ backgroundColor: tone.dot }} />
      {availabilityLabel[availability]}
    </span>
  );
}
