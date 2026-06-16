import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { FeaturedVehicles } from "@/components/home/featured-vehicles";
import { ProcessSection } from "@/components/home/process-section";
import { CtaSection } from "@/components/home/cta-section";
import { getDestacados } from "@/lib/supabase/queries";

export default async function HomePage() {
  const destacado = (await getDestacados())[0];
  return (
    <>
      <Hero destacado={destacado} />
      <TrustStrip />
      <FeaturedVehicles />
      <ProcessSection />
      <CtaSection />
    </>
  );
}
