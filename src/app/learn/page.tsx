import type { Metadata } from "next";
import { Info } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Breadcrumbs from "@/components/navigation/Breadcrumbs";
import LevelCard from "@/components/catalogue/LevelCard";
import { levelsByStage } from "@/data/catalogue";

export const metadata: Metadata = {
  title: "Learning Catalogue | Intellia360",
  description:
    "Browse the full Intellia360 learning catalogue by school level — Primary 2 to Primary 5 and Secondary 1 to Secondary 3.",
};

const stageTitle: Record<string, string> = {
  primary: "Primary school",
  secondary: "Secondary school",
};

export default function LearnCatalogue() {
  const grouped = levelsByStage();

  return (
    <div>
      <Breadcrumbs items={[{ label: "Catalogue" }]} />

      <SectionHeading
        align="center"
        eyebrow="Learning Catalogue"
        title="Browse learning by school level"
        description="Pick a level to see the subjects and modules we offer for it. Levels are labelled honestly as Available, Coming soon or Planned."
      />

      <div className="mt-14 space-y-14">
        {grouped.map(({ stage, items }) => (
          <section key={stage} aria-labelledby={`stage-${stage}`}>
            <h2 id={`stage-${stage}`} className="mb-5 text-xl font-extrabold text-ink">
              {stageTitle[stage]}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((level, i) => (
                <LevelCard key={level.id} level={level} index={i} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Honest scope note */}
      <Reveal className="mx-auto mt-16 max-w-3xl">
        <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 text-[13px] leading-relaxed text-muted">
          <Info size={18} className="mt-0.5 shrink-0 text-royal" />
          <p>
            <strong className="text-ink">About this catalogue.</strong> The level grade on a module
            describes the learning content, not an admission guarantee. The AEIS Primary admissions
            test assesses the level immediately below the one being applied for — confirm the right
            level with official MOE and SEAB guidance.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
