import { MemoryList } from "@/components/memoria/memory-list";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { readObservations } from "@/lib/data/engram/engram-reader";

export const dynamic = "force-dynamic";

export default async function MemoriaPage() {
  const observations = readObservations(150);

  return (
    <div>
      <Reveal>
        <PageHeader
          eyebrow="Cerebro"
          title="Memoria"
          subtitle="El conocimiento persistente del proyecto en engram: decisiones, arquitectura, bugs y descubrimientos que sobreviven entre sesiones."
        />
      </Reveal>
      <Reveal delay={0.06}>
        <MemoryList observations={observations} />
      </Reveal>
    </div>
  );
}
