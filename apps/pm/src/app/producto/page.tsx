import { ProductExplorer } from "@/components/producto/product-explorer";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";

export default function ProductoPage() {
  return (
    <div>
      <Reveal>
        <PageHeader
          eyebrow="El producto"
          title="Qué construimos"
          subtitle="Las 4 áreas de AgentBot Autos, feature por feature, con la representación gráfica de cada proceso. Entrá a un área y explorá cada cosa."
        />
      </Reveal>
      <Reveal delay={0.06}>
        <ProductExplorer />
      </Reveal>
    </div>
  );
}
