"use client";

import { motion } from "motion/react";
import { Car, Calculator, Handshake, KeyRound } from "lucide-react";

const PASOS = [
  {
    icon: Car,
    title: "Comprá",
    desc: "Elegí entre nuestro stock certificado. Te asesoramos para que aciertes según tu uso y presupuesto.",
  },
  {
    icon: Calculator,
    title: "Cotizá",
    desc: "Simulá contado, cuotas o entrega + cuotas en segundos. Sin sorpresas, todo claro de entrada.",
  },
  {
    icon: KeyRound,
    title: "Permutá / Vendé",
    desc: "Tomamos tu usado como parte de pago o te lo compramos. Tasación justa en el día.",
  },
  {
    icon: Handshake,
    title: "Consigná",
    desc: "Dejá tu auto en nuestras manos: lo publicamos, lo mostramos y lo vendemos por vos.",
  },
];

export function ProcessSection() {
  return (
    <section id="proceso" className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Cómo trabajamos
          </h2>
          <p className="mt-3 text-balance text-muted-foreground">
            Todo el proceso pensado para reducir la fricción a cero. Cada paso,
            medido y a tu favor.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PASOS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <span className="absolute right-5 top-5 font-mono text-sm text-muted-foreground/50">
                0{i + 1}
              </span>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <p.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
