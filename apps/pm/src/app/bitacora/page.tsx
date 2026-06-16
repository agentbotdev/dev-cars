import { BitacoraList } from "@/components/bitacora/bitacora-list";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { parseBitacora } from "@/lib/data/markdown/parse-bitacora";

export const dynamic = "force-dynamic";

export default async function BitacoraPage() {
  const entries = await parseBitacora();

  return (
    <div>
      <Reveal>
        <PageHeader
          eyebrow="Historial"
          title="Bitácora"
          subtitle="Handoffs, decisiones, errores y deuda técnica — todo lo que pasó en el proyecto, sin abrir un solo archivo."
        />
      </Reveal>
      <Reveal delay={0.06}>
        <BitacoraList entries={entries} />
      </Reveal>
    </div>
  );
}
