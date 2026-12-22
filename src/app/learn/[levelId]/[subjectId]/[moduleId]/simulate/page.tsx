'use client';

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { getLevel, getSubject, getModule } from "@/data/catalogue";
import type { SubjectId } from "@/data/catalogue/types";
import { useProgress } from "@/hooks/useProgress";
import Breadcrumbs from "@/components/navigation/Breadcrumbs";
import PlaceValueSim from "@/components/learn/simulations/PlaceValueSim";
import AddSubSim from "@/components/learn/simulations/AddSubSim";
import MulDivSim from "@/components/learn/simulations/MulDivSim";
import GeometrySim from "@/components/learn/simulations/GeometrySim";
import PatternsSim from "@/components/learn/simulations/PatternsSim";

/** The in-app simulation hosts (Maths P2 only). Keys match module slugs. */
const sims = {
  "place-value": PlaceValueSim,
  "addition-subtraction": AddSubSim,
  "multiplication-division": MulDivSim,
  "shapes-geometry": GeometrySim,
  "patterns-logic": PatternsSim,
} as const;

const emoji: Record<string, string> = {
  "place-value": "🧱", "addition-subtraction": "➕", "multiplication-division": "✖️",
  "shapes-geometry": "🔷", "patterns-logic": "🧩",
};

export default function SimulatePage() {
  const params = useParams<{ levelId: string; subjectId: string; moduleId: string }>();
  const { markSimulationComplete, isSimulationComplete } = useProgress();
  const [justFinished, setJustFinished] = useState(false);

  const level = getLevel(params.levelId);
  const subject = getSubject(params.subjectId as SubjectId);
  const moduleRec = level && subject ? getModule(level.id, subject.id, params.moduleId) : undefined;

  if (!level || !subject || !moduleRec) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-muted">Module not found.</p>
        <Link href="/learn" className="mt-4 inline-block rounded-full bg-royal px-6 py-2.5 font-semibold text-white">Back to catalogue</Link>
      </div>
    );
  }

  // The simulate route is only meaningful for in-app modules.
  // External (static-app) modules are launched from the module overview page.
  const Sim = sims[moduleRec.slug as keyof typeof sims];
  if (!Sim) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em]" style={{ color: moduleRec.color }}>
          No in-app simulation
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-ink">{moduleRec.title}</h1>
        <p className="mt-2 text-muted">This module is delivered as a self-contained app. Open it from its overview page.</p>
        <Link href={`/learn/${level.id}/${subject.id}/${moduleRec.slug}`} className="learn-btn mt-6 inline-flex text-white" style={{ backgroundColor: moduleRec.color }}>
          Back to {moduleRec.title}
        </Link>
      </div>
    );
  }

  const topicKey = moduleRec.slug;
  const done = isSimulationComplete(topicKey) || justFinished;
  const onComplete = () => { markSimulationComplete(topicKey); setJustFinished(true); };
  const color = moduleRec.color ?? subject.color;
  const simProps = { onComplete, color };

  const overviewHref = `/learn/${level.id}/${subject.id}/${moduleRec.slug}`;
  const quizHref = `${overviewHref}/quiz`;

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[
        { label: "Catalogue", href: "/learn" },
        { label: level.label, href: `/learn/${level.id}` },
        { label: subject.label, href: `/learn/${level.id}/${subject.id}` },
        { label: moduleRec.title, href: overviewHref },
        { label: "Simulation" },
      ]} />
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl text-xl" style={{ backgroundColor: `${color}15` }}>{emoji[moduleRec.slug] ?? "✨"}</span>
        <div>
          <h1 className="text-2xl font-extrabold text-ink">{moduleRec.title}</h1>
          <p className="text-sm text-muted">Interactive simulation</p>
        </div>
      </motion.div>

      <div className="learn-card p-6 sm:p-7">
        <Sim {...simProps} />
      </div>

      {done && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href={quizHref} className="learn-btn flex-1 text-white" style={{ backgroundColor: color }}>📝 Take the quiz</Link>
          <Link href={overviewHref} className="learn-btn border-2 border-line text-muted">Back to module</Link>
        </motion.div>
      )}
    </div>
  );
}
