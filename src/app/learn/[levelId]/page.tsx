import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Breadcrumbs from "@/components/navigation/Breadcrumbs";
import AvailabilityBadge from "@/components/catalogue/AvailabilityBadge";
import SubjectCard from "@/components/catalogue/SubjectCard";
import { catalogue, getLevel, getSubjectsForLevel, getModulesFor } from "@/data/catalogue";

export function generateStaticParams() {
  return catalogue.levels.map((l) => ({ levelId: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ levelId: string }> }): Promise<Metadata> {
  const { levelId } = await params;
  const level = getLevel(levelId);
  if (!level) return { title: "Level not found | Intellia360" };
  return {
    title: `${level.label} subjects | Intellia360`,
    description: `Browse ${level.label} subjects and modules on Intellia360.`,
  };
}

export default async function LevelPage({ params }: { params: Promise<{ levelId: string }> }) {
  const { levelId } = await params;
  const level = getLevel(levelId);
  if (!level) notFound();

  const subjects = getSubjectsForLevel(level.id);

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Catalogue", href: "/learn" },
        { label: level.label },
      ]} />

      <div className="mb-10">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="grid size-14 place-items-center rounded-2xl bg-mist text-xl font-extrabold text-deep">{level.code}</span>
          <div className="flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-ink">{level.label}</h1>
              <AvailabilityBadge availability={level.availability} size="md" />
            </div>
            <p className="max-w-2xl text-base text-muted">{level.description}</p>
          </div>
        </div>
      </div>

      {subjects.length === 0 ? (
        <EmptyState level={level.label} />
      ) : (
        <>
          <SectionHeading
            eyebrow="Subjects"
            title="Choose a subject"
            description="Each subject has its own set of modules for this level."
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, i) => (
              <SubjectCard
                key={subject.id}
                level={level}
                subject={subject}
                modules={getModulesFor(level.id, subject.id)}
                index={i}
              />
            ))}
          </div>
        </>
      )}

      {level.availability !== "available" && (
        <Reveal className="mx-auto mt-10 max-w-3xl">
          <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 text-[13px] leading-relaxed text-muted">
            <Info size={18} className="mt-0.5 shrink-0 text-royal" />
            <p>
              <strong className="text-ink">This level is {level.availability === "planned" ? "planned" : "coming soon"}.</strong>{" "}
              We&apos;re showing the subjects that will appear here so you can see the breadth of the service — but the modules under them are not available yet.
            </p>
          </div>
        </Reveal>
      )}
    </div>
  );
}

function EmptyState({ level }: { level: string }) {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="text-lg font-semibold text-ink">No subjects listed yet for {level}.</p>
      <p className="mt-2 text-sm text-muted">New subjects will appear as content is authored.</p>
      <Link href="/learn" className="mt-6 inline-flex rounded-full bg-royal px-6 py-2.5 text-sm font-semibold text-white">
        Back to all levels
      </Link>
    </div>
  );
}
