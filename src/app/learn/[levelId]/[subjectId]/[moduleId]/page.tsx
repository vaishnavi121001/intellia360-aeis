import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, ExternalLink, Play, Info } from "lucide-react";
import Breadcrumbs from "@/components/navigation/Breadcrumbs";
import AvailabilityBadge from "@/components/catalogue/AvailabilityBadge";
import { catalogue, getLevel, getSubject, getModule, isModuleLaunchable } from "@/data/catalogue";
import type { SubjectId } from "@/data/catalogue/types";

export function generateStaticParams() {
  return catalogue.modules
    .filter((m) => m.availability === "available") // only pre-render the launchable ones
    .map((m) => ({ levelId: m.levelId, subjectId: m.subjectId, moduleId: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ levelId: string; subjectId: string; moduleId: string }> }): Promise<Metadata> {
  const { levelId, subjectId, moduleId } = await params;
  const level = getLevel(levelId);
  const subject = getSubject(subjectId as SubjectId);
  const moduleRec = level && subject ? getModule(level.id, subject.id, moduleId) : undefined;
  if (!level || !subject || !moduleRec) return { title: "Module not found | Intellia360" };
  return {
    title: `${moduleRec.title} — ${level.label} ${subject.label} | Intellia360`,
    description: moduleRec.summary,
  };
}

export default async function ModuleOverview({ params }: { params: Promise<{ levelId: string; subjectId: string; moduleId: string }> }) {
  const { levelId, subjectId, moduleId } = await params;
  const level = getLevel(levelId);
  const subject = getSubject(subjectId as SubjectId);
  const moduleRec = level && subject ? getModule(level.id, subject.id, moduleId) : undefined;
  if (!level || !subject || !moduleRec) notFound();

  const color = moduleRec.color ?? subject.color;
  const launchable = isModuleLaunchable(moduleRec);
  const isExternal = moduleRec.launch.kind === "static-app";
  const launchHref = isExternal ? moduleRec.launch.staticPath! : moduleRec.launch.href!;

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[
        { label: "Catalogue", href: "/learn" },
        { label: level.label, href: `/learn/${level.id}` },
        { label: subject.label, href: `/learn/${level.id}/${subject.id}` },
        { label: moduleRec.title },
      ]} />

      <div className="learn-card overflow-hidden">
        {/* Header */}
        <div className="relative isolate overflow-hidden px-8 py-8 text-white" style={{ backgroundColor: color }}>
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-br from-white/10 to-black/20" />
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <AvailabilityBadge availability={moduleRec.availability} />
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold text-white ring-1 ring-white/25">
              {moduleRec.learningContentGrade}
            </span>
            {moduleRec.estimatedMinutes && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold text-white ring-1 ring-white/25">
                <Clock size={12} /> {moduleRec.estimatedMinutes} min
              </span>
            )}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">{moduleRec.title}</h1>
          <p className="mt-2 max-w-2xl text-white/90">{moduleRec.summary}</p>
        </div>

        <div className="p-8">
          {/* Interaction tags */}
          {moduleRec.interactionTags.length > 0 && (
            <div className="mb-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-muted">What you&apos;ll do</p>
              <div className="flex flex-wrap gap-1.5">
                {moduleRec.interactionTags.map((tag) => (
                  <span key={tag} className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ backgroundColor: `${color}12`, color }}>
                    {tag.replace(/-/g, " ")}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Objectives */}
          {moduleRec.objectives.length > 0 && (
            <div className="mb-8">
              <h2 className="mb-3 text-lg font-bold text-ink">Learning objectives</h2>
              <div className="space-y-2">
                {moduleRec.objectives.map((obj) => (
                  <div key={obj} className="flex items-start gap-3 rounded-xl p-3" style={{ backgroundColor: `${color}0a` }}>
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color }} />
                    <span className="text-sm text-ink">{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            {launchable ? (
              isExternal ? (
                <a href={launchHref} className="learn-btn flex-1 text-white" style={{ backgroundColor: color }}>
                  <Play size={20} /> Open interactive module
                  <ExternalLink size={14} />
                </a>
              ) : (
                <Link href={launchHref} className="learn-btn flex-1 text-white" style={{ backgroundColor: color }}>
                  <Play size={20} /> Start simulation
                </Link>
              )
            ) : (
              <div className="learn-btn flex-1 border-2 border-line text-muted">
                <Info size={16} /> {moduleRec.launch.note ?? "Not available yet"}
              </div>
            )}
          </div>

          {/* Guidance notes under the action */}
          {launchable && isExternal && (
            <p className="mt-3 text-center text-xs text-muted">
              This module has its own activities and quiz built in.
            </p>
          )}
          {launchable && !isExternal && (
            <p className="mt-3 text-center text-xs text-muted">
              Finish the simulation to unlock the quiz.
            </p>
          )}
          {moduleRec.aeisAdmissionTargets && moduleRec.aeisAdmissionTargets.length > 0 && (
            <p className="mt-6 flex items-start gap-2 rounded-xl border border-line bg-mist p-3 text-xs leading-relaxed text-muted">
              <Info size={14} className="mt-0.5 shrink-0" />
              <span>
                <strong className="text-ink">AEIS mapping note:</strong>{" "}
                This Primary 2 content may support preparation for admission to{" "}
                <strong className="text-ink">{moduleRec.aeisAdmissionTargets.join(", ")}</strong>.
                Confirm the right level with official MOE and SEAB guidance before relying on this for admission preparation.
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
