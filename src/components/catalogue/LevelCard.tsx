'use client';

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import type { LearningLevel } from "@/data/catalogue/types";
import { availabilityTone } from "@/data/catalogue/types";
import AvailabilityBadge from "./AvailabilityBadge";

type Props = { level: LearningLevel; index: number };

/** Big tile on the top-level catalogue page. One per learning level. */
export default function LevelCard({ level, index }: Props) {
  const reduce = useReducedMotion();
  const launchable = level.availability === "available";
  const tone = availabilityTone[level.availability];

  const content = (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-card transition duration-300 ${
        launchable ? "hover:-translate-y-1 hover:shadow-lift" : ""
      }`}
    >
      {/* Coloured strip at the top signals status */}
      <div className="h-1.5 w-full" style={{ backgroundColor: tone.dot }} aria-hidden />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <span
            className="grid size-14 place-items-center rounded-2xl text-xl font-extrabold"
            style={{ backgroundColor: launchable ? "#f6f4fc" : tone.bg, color: launchable ? "#2a0f63" : tone.fg }}
          >
            {level.code}
          </span>
          <AvailabilityBadge availability={level.availability} />
        </div>
        <h3 className="text-xl font-extrabold tracking-tight text-ink">{level.label}</h3>
        <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">{level.description}</p>

        {launchable ? (
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-royal transition-transform duration-300 group-hover:translate-x-0.5">
            Browse subjects <ArrowRight size={16} />
          </span>
        ) : (
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-muted">
            <Lock size={14} /> Not open yet
          </span>
        )}
      </div>
    </motion.article>
  );

  // Both coming-soon and planned levels are still browsable (they show their
  // own honest empty state), so we link them all — just with different affordances.
  return (
    <Link href={`/learn/${level.id}`} aria-label={`${level.label} — ${level.availability}`} className="h-full">
      {content}
    </Link>
  );
}
