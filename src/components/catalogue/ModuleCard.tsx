'use client';

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ExternalLink, Clock, Lock,
  Blocks, PlusCircle, Grid3x3, Shapes, Puzzle,
  BookOpen, PencilRuler, PenLine, Ear, Mic,
  Calculator, Brain, type LucideIcon,
} from "lucide-react";
import type { LearningLevel, LearningSubject, ModuleRecord } from "@/data/catalogue/types";
import { availabilityTone, isModuleLaunchable } from "@/data/catalogue/types";
import AvailabilityBadge from "./AvailabilityBadge";

const icons: Record<string, LucideIcon> = {
  blocks: Blocks,
  "plus-minus": PlusCircle,
  grid: Grid3x3,
  shapes: Shapes,
  puzzle: Puzzle,
  "book-open": BookOpen,
  "pencil-ruler": PencilRuler,
  "pen-line": PenLine,
  ear: Ear,
  mic: Mic,
  calculator: Calculator,
  brain: Brain,
};

type Props = {
  level: LearningLevel;
  subject: LearningSubject;
  module: ModuleRecord;
  index: number;
};

export default function ModuleCard({ level, subject, module: m, index }: Props) {
  const reduce = useReducedMotion();
  const Icon = icons[m.icon ?? subject.icon] ?? BookOpen;
  const color = m.color ?? subject.color;
  const tone = availabilityTone[m.availability];
  const launchable = isModuleLaunchable(m);
  const isExternal = m.launch.kind === "static-app";

  // All cards route to the module overview page for consistency.
  const overviewHref = `/learn/${m.levelId}/${m.subjectId}/${m.slug}`;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: reduce ? 0 : index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={overviewHref}
        aria-label={`${m.title} (${level.label} ${subject.label})`}
        className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] border bg-white transition duration-300 ${
          launchable
            ? "border-line shadow-card hover:-translate-y-1.5 hover:shadow-lift motion-reduce:hover:translate-y-0"
            : "border-line/70 shadow-sm"
        }`}
      >
        <div
          className="relative isolate overflow-hidden px-6 pb-6 pt-6 text-white"
          style={{ backgroundColor: launchable ? color : "#8a85a3" }}
        >
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-br from-white/10 to-black/20" />
          <Icon aria-hidden strokeWidth={1} className="absolute -bottom-5 -right-3 -z-10 size-28 text-white/15 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/25 backdrop-blur">
              <Icon aria-hidden size={24} strokeWidth={1.9} />
            </span>
            <AvailabilityBadge availability={m.availability} />
          </div>
          <h3 className="mt-5 text-xl font-extrabold tracking-tight">{m.title}</h3>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-[15px] leading-relaxed text-muted">{m.summary}</p>

          {/* Interaction tags — tell the learner WHAT they'll do, not just the topic. */}
          {m.interactionTags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {m.interactionTags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: `${color}12`, color }}
                >
                  {tag.replace(/-/g, " ")}
                </span>
              ))}
            </div>
          )}

          {m.estimatedMinutes && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted">
              <Clock size={12} /> About {m.estimatedMinutes} minutes
            </p>
          )}

          {/* Footer action */}
          <span
            className="learn-btn mt-6 w-full text-white"
            style={{ backgroundColor: launchable ? color : tone.dot }}
          >
            {launchable
              ? (<>Open module {isExternal ? <ExternalLink size={16} /> : <ArrowRight size={16} />}</>)
              : (<><Lock size={14} /> Not open yet</>)}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
