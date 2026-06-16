import { GlassCard } from "@/components/glass/glass-card";
import { MilestoneRail } from "@/components/roadmap/milestone-rail";
import { SprintCard } from "@/components/roadmap/sprint-card";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { parseRoadmap } from "@/lib/data/markdown/parse-roadmap";

export const dynamic = "force-dynamic";

export default async function RoadmapPage() {
  const { milestones, sprints } = await parseRoadmap();

  const currentIdx = (() => {
    const idx = sprints.findIndex((s) => {
      const total = s.items.length;
      const hechos = s.items.filter((i) => i.estado === "hecho").length;
      return total === 0 || hechos < total;
    });
    return idx < 0 ? 0 : idx;
  })();

  return (
    <div className="space-y-10">
      <Reveal>
        <PageHeader
          eyebrow="Timelapse"
          title="Roadmap"
          subtitle="Hitos H0–H7 con dependencias y sprints calendarizados. Fecha base: semana del 16-jun-2026."
        />
      </Reveal>

      <Reveal delay={0.05}>
        <section>
          <SectionTitle hint={`${milestones.length} hitos`}>Hitos</SectionTitle>
          <GlassCard className="p-5">
            <MilestoneRail milestones={milestones} />
          </GlassCard>
        </section>
      </Reveal>

      <section>
        <SectionTitle hint={`${sprints.length} sprints`}>Sprints</SectionTitle>
        {sprints.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sprints.map((s, i) => (
              <Reveal key={s.nombre} delay={0.04 * i}>
                <SprintCard sprint={s} current={i === currentIdx} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-dim">No se encontraron sprints.</p>
        )}
      </section>
    </div>
  );
}
