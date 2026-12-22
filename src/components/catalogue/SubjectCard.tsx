'use client';

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calculator, BookOpen, Brain, type LucideIcon } from "lucide-react";
import type { LearningLevel, LearningSubject, ModuleRecord } from "@/data/catalogue/types";
import AvailabilityBadge from "./AvailabilityBadge";

const icons: Record<string, LucideIcon> = {
  calculator: Calculator,
  "book-open": BookOpen,
  brain: Brain,
};

type Props = {
  level: LearningLevel;
  subject: LearningSubject;
  modules: ModuleRecord[];
  index: number;
};

/** Card on /learn/[levelId] — one per subject for the given level. */
export default function SubjectCard({ level, subject, modules, index }: Props) {
  const reduce = useReducedMotion();
  const Icon = icons[subject.icon] ?? BookOpen;

  const availableCount = modules.filter((m) => m.availability === "available").length;
  const totalCount = modules.length;

  // The subject card shows the overall availability of its module set.
  const subjectAvailability = availableCount > 0
    ? "available"
    : modules.every((m) => m.availability === "planned")
      ? "planned"
      : "coming-soon";

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={`/learn/${level.id}/${subject.id}`}
        aria-label={`${subject.label} for ${level.label}`}
        className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift motion-reduce:hover:translate-y-0"
      >
        <div className="relative isolate overflow-hidden px-6 pb-6 pt-6 text-white" style={{ backgroundColor: subject.color }}>
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-br from-white/15 to-black/20" />
          <Icon aria-hidden strokeWidth={1} className="absolute -bottom-5 -right-3 -z-10 size-28 text-white/15 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/25 backdrop-blur">
              <Icon aria-hidden size={24} strokeWidth={1.9} />
            </span>
            <AvailabilityBadge availability={subjectAvailability} />
          </div>
          <h3 className="mt-5 text-xl font-extrabold tracking-tight">{subject.label}</h3>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-[15px] leading-relaxed text-muted">{subject.description}</p>

          <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="rounded-full px-2.5 py-1 text-xs" style={{ backgroundColor: `${subject.color}15`, color: subject.color }}>
              {availableCount} / {totalCount} modules available
            </span>
          </div>

          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: subject.color }}>
            Browse modules <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
