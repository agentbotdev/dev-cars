import { ShieldCheck, ClipboardCheck, Rotate3d, Banknote } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, title: "Garantía real", desc: "Todos nuestros usados con garantía escrita." },
  { icon: ClipboardCheck, title: "Inspección 200 puntos", desc: "Revisión mecánica y legal antes de publicar." },
  { icon: Rotate3d, title: "Recorrido 360°", desc: "Mirá cada detalle del auto desde tu casa." },
  { icon: Banknote, title: "Financiación a medida", desc: "Contado, cuotas o permuta. Vos elegís." },
];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {ITEMS.map((it) => (
          <div key={it.title} className="flex items-start gap-3 py-6 pr-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <it.icon className="size-5" />
            </span>
            <div>
              <p className="text-sm font-medium">{it.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
