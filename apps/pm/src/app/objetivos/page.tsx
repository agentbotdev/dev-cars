import { GlassCard } from "@/components/glass/glass-card";
import { ObjectiveCard } from "@/components/objetivos/objective-card";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { parseObjetivos } from "@/lib/data/markdown/parse-objetivos";
import type { CategoriaObjetivo } from "@/lib/data/types";

export const dynamic = "force-dynamic";

const CAT_LABEL: Record<CategoriaObjetivo, string> = {
  producto: "Producto",
  negocio: "Negocio",
  proceso: "Proceso de venta · el GAP medido",
  desarrollo: "Desarrollo",
};

const CAT_ORDER: CategoriaObjetivo[] = [
  "producto",
  "negocio",
  "proceso",
  "desarrollo",
];

export default async function ObjetivosPage() {
  const { objectives, kpis } = await parseObjetivos();

  return (
    <div className="space-y-10">
      <Reveal>
        <PageHeader
          eyebrow="Norte"
          title="Objetivos y KPIs"
          subtitle="La tesis del GAP hecha métrica. Los valores reales se conectan cuando exista la data (Fase 1 en adelante)."
        />
      </Reveal>

      {CAT_ORDER.map((cat) => {
        const items = objectives.filter((o) => o.categoria === cat);
        if (!items.length) return null;
        return (
          <section key={cat}>
            <SectionTitle hint={`${items.length}`}>{CAT_LABEL[cat]}</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((o, i) => (
                <Reveal key={`${cat}-${o.id}-${i}`} delay={0.03 * i}>
                  <ObjectiveCard o={o} />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}

      {kpis.length > 0 && (
        <section>
          <SectionTitle hint="se conectan en Fase 1+">
            KPIs operativos
          </SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {kpis.map((k, i) => (
              <Reveal key={`${k.grupo}-${i}`} delay={0.03 * i}>
                <GlassCard className="h-full p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold tracking-tight text-ink">
                      {k.nombre}
                    </h3>
                    <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-ink-faint">
                      placeholder
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                    {k.definicion}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
