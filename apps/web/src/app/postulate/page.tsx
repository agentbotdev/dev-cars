import type { Metadata } from "next";
import { Briefcase, TrendingUp, Users } from "lucide-react";
import { PostulateForm } from "@/components/postulate/postulate-form";
import { AGENCIA_DEMO } from "@/data/agencia";

export const metadata: Metadata = {
  title: "Sumate al equipo",
  description:
    "¿Sos vendedor de autos y querés crecer? Postulate para trabajar en nuestra agencia. Buscamos gente con ganas y actitud.",
};

const BENEFICIOS = [
  { icon: TrendingUp, title: "Crecé de verdad", desc: "Herramientas y procesos para vender más y mejor." },
  { icon: Users, title: "Buen equipo", desc: "Trabajá con gente que sabe y te banca." },
  { icon: Briefcase, title: "Comisiones claras", desc: "Reglas transparentes y objetivos alcanzables." },
];

export default function PostulatePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-sm font-medium text-brand">Trabajá con nosotros</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Sumate al equipo de {AGENCIA_DEMO.nombre}
        </h1>
        <p className="mt-3 text-balance text-muted-foreground">
          Buscamos vendedores con ganas de crecer. Si te apasionan los autos y la
          atención al cliente, queremos conocerte.
        </p>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {BENEFICIOS.map((b) => (
          <div key={b.title} className="rounded-2xl border border-border bg-card p-5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <b.icon className="size-5" />
            </span>
            <h2 className="mt-4 text-base font-semibold">{b.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <PostulateForm />
      </div>
    </div>
  );
}
