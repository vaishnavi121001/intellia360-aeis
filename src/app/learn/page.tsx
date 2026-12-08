'use client';

import { TrendingUp, Award, Star, Info, RotateCcw } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TopicCard from "@/components/learn/TopicCard";
import ProgressBar from "@/components/learn/ProgressBar";
import { topics } from "@/data/learn";
import { useProgress } from "@/hooks/useProgress";

export default function LearnDashboard() {
  const {
    getTopicBestScore, getTopicAttempts, isSimulationComplete,
    getOverallProgress, resetProgress, progress,
  } = useProgress();

  const overall = getOverallProgress();
  const totalAttempts = topics.reduce((s, t) => s + getTopicAttempts(t.id), 0);
  const completed = topics.filter((t) => isSimulationComplete(t.id)).length;
  const hasProgress = progress.completedSimulations.length > 0 || progress.quizResults.length > 0;

  const stats = [
    { icon: TrendingUp, label: "Overall progress", value: `${overall}%`, bar: overall },
    { icon: Award, label: "Modules started", value: `${completed} / ${topics.length}` },
    { icon: Star, label: "Quizzes taken", value: `${totalAttempts}` },
  ];

  return (
    <div>
      <SectionHeading
        align="center"
        eyebrow="Interactive Maths Practice"
        title="Primary 2 Mathematics — learn by doing"
        description="Pick a module to explore an interactive simulation, then check your understanding with a short quiz. Everything runs in your browser."
      />

      {/* Stats */}
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="learn-card p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-lavender-soft text-royal">
                <s.icon size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold text-muted">{s.label}</p>
                <p className="text-2xl font-extrabold text-ink">{s.value}</p>
              </div>
            </div>
            {s.bar !== undefined && <div className="mt-3"><ProgressBar value={s.bar} color="#6a3cf0" /></div>}
          </Reveal>
        ))}
      </div>

      {/* Modules */}
      <div className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-ink">Learning modules</h3>
            <p className="text-sm text-muted">Five selected topics, each with a simulation and a quiz.</p>
          </div>
          {hasProgress && (
            <button
              onClick={() => { if (confirm("Reset all saved progress on this browser?")) resetProgress(); }}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-semibold text-muted transition-colors hover:border-royal hover:text-royal"
            >
              <RotateCcw size={15} /> Reset progress
            </button>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, i) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              bestScore={getTopicBestScore(topic.id)}
              attempts={getTopicAttempts(topic.id)}
              simulationComplete={isSimulationComplete(topic.id)}
              index={i}
            />
          ))}
        </div>
      </div>

      {/* Honest scope note */}
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 text-[13px] leading-relaxed text-muted">
          <Info size={18} className="mt-0.5 shrink-0 text-royal" />
          <p>
            <strong className="text-ink">About this practice area.</strong> These five modules cover
            selected Primary 2 Mathematics topics for practice. They are not a complete Primary 2
            syllabus — topics such as fractions, money, measurement, time and picture graphs are not yet
            included — and this is not an official AEIS examination product. For AEIS, note that the
            Primary admissions test assesses the level immediately below the one being applied for, so
            families should confirm the right level with official MOE and SEAB guidance.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
