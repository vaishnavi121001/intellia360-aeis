import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumbs from "@/components/navigation/Breadcrumbs";
import AvailabilityBadge from "@/components/catalogue/AvailabilityBadge";
import ModuleCard from "@/components/catalogue/ModuleCard";
import { catalogue, getLevel, getSubject, getModulesFor } from "@/data/catalogue";
import type { SubjectId } from "@/data/catalogue/types";

export function generateStaticParams() {
  // All (level, subject) combinations that actually have at least one module in the registry.
  const pairs = new Set<string>();
  for (const m of catalogue.modules) pairs.add(`${m.levelId}|${m.subjectId}`);
  return [...pairs].map((p) => {
    const [levelId, subjectId] = p.split("|");
    return { levelId, subjectId };
  });
}

export async function generateMetadata({ params }: { params: Promise<{ levelId: string; subjectId: string }> }): Promise<Metadata> {
  const { levelId, subjectId } = await params;
  const level = getLevel(levelId);
  const subject = getSubject(subjectId as SubjectId);
  if (!level || !subject) return { title: "Not found | Intellia360" };
  return {
    title: `${level.label} ${subject.label} modules | Intellia360`,
    description: `Browse ${level.label} ${subject.label} modules on Intellia360.`,
  };
}

export default async function SubjectPage({ params }: { params: Promise<{ levelId: string; subjectId: string }> }) {
  const { levelId, subjectId } = await params;
  const level = getLevel(levelId);
  const subject = getSubject(subjectId as SubjectId);
  if (!level || !subject) notFound();

  const modules = getModulesFor(level.id, subject.id);

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Catalogue", href: "/learn" },
        { label: level.label, href: `/learn/${level.id}` },
        { label: subject.label },
      ]} />

      <div className="mb-10 flex flex-wrap items-start gap-4">
        <span className="grid size-14 place-items-center rounded-2xl text-xl" style={{ backgroundColor: `${subject.color}15`, color: subject.color }}>
          <span className="text-2xl font-extrabold">{subject.label[0]}</span>
        </span>
        <div className="flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-ink">
              {level.label} {subject.label}
            </h1>
          </div>
          <p className="max-w-2xl text-base text-muted">{subject.description}</p>
        </div>
      </div>

      {modules.length === 0 ? (
        <EmptyState level={level.label} subject={subject.label} />
      ) : modules.every((m) => m.availability !== "available") ? (
        <ShellState modules={modules} />
      ) : (
        <>
          <SectionHeading
            eyebrow="Modules"
            title="Pick a module to begin"
            description="Each card describes what the learner will do — not just the topic name."
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => (
              <ModuleCard key={m.id} level={level} subject={subject} module={m} index={i} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function EmptyState({ level, subject }: { level: string; subject: string }) {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="text-lg font-semibold text-ink">No {subject} modules listed yet for {level}.</p>
      <Link href="/learn" className="mt-6 inline-flex rounded-full bg-royal px-6 py-2.5 text-sm font-semibold text-white">
        Back to catalogue
      </Link>
    </div>
  );
}

function ShellState({ modules }: { modules: ReturnType<typeof getModulesFor> }) {
  const only = modules[0];
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-line bg-white p-8 text-center">
      <AvailabilityBadge availability={only.availability} size="md" className="mb-4" />
      <h2 className="text-2xl font-extrabold text-ink">{only.title}</h2>
      <p className="mt-2 text-muted">{only.summary}</p>
      {only.launch.note && <p className="mt-3 text-xs italic text-muted">{only.launch.note}</p>}
    </div>
  );
}
