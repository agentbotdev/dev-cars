import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { AGENCIA_DEMO } from "@/data/agencia";
import { mensajeGeneral } from "@/lib/whatsapp";

export function CtaSection() {
  const a = AGENCIA_DEMO;
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-14 text-center text-brand-foreground sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 size-72 rounded-full bg-black/10" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            ¿Listo para encontrar tu próximo auto?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-brand-foreground/80">
            Escribinos por WhatsApp y un asesor te ayuda a elegir según tu
            presupuesto y forma de pago. Sin compromiso.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <WhatsappButton
              numero={a.whatsapp}
              mensaje={mensajeGeneral(a)}
              label="Hablar con un asesor"
              size="lg"
            />
            <Link
              href="/catalogo"
              className="inline-flex h-13 items-center gap-1.5 rounded-full border border-white/30 px-7 text-base font-medium transition hover:bg-white/10"
            >
              Explorar catálogo <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
