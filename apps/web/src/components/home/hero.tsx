"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Search, Star, ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { WhatsappButton } from "@/components/whatsapp/whatsapp-button";
import { AGENCIA_DEMO } from "@/data/agencia";
import { mensajeGeneral } from "@/lib/whatsapp";
import { formatPrecio, formatNumero } from "@/lib/format";
import type { Vehiculo } from "@/types";

const Hero3DScene = dynamic(() => import("./hero-3d-scene"), { ssr: false });

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

// Tags rápidos del hero: deep-link al catálogo con filtros (tipo / valor / año) aplicados.
const QUICK_FILTERS = [
  { label: "SUVs", href: "/catalogo?tipo=suv" },
  { label: "Pickups", href: "/catalogo?tipo=pickup" },
  { label: "Sedanes", href: "/catalogo?tipo=sedan" },
  { label: "Hasta $20M", href: "/catalogo?precio_max=20000000" },
  { label: "Hasta $30M", href: "/catalogo?precio_max=30000000" },
  { label: "2020 o más nuevo", href: "/catalogo?anio_min=2020" },
];

export function Hero({ destacado }: { destacado: Vehiculo }) {
  const a = AGENCIA_DEMO;
  return (
    <section className="section-dark relative overflow-hidden">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <Hero3DScene />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        {/* Texto */}
        <div>
          <motion.div initial="hidden" animate="show" custom={0} variants={fadeUp}>
            <span className="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <ShieldCheck className="size-3.5 text-electric" />
              {a.anios_experiencia} años · {formatNumero(a.autos_vendidos)}+ autos entregados
            </span>
          </motion.div>

          <motion.h1
            initial="hidden" animate="show" custom={1} variants={fadeUp}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Tu próximo auto
            <br />
            <span className="text-gradient">te está esperando</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate="show" custom={2} variants={fadeUp}
            className="mt-6 max-w-md text-balance text-lg text-slate-300"
          >
            Usados certificados, 0km y motos. Con garantía real, inspección y la
            financiación que te conviene. A un WhatsApp de distancia.
          </motion.p>

          <motion.form
            action="/catalogo" method="get"
            initial="hidden" animate="show" custom={3} variants={fadeUp}
            className="glass-dark mt-8 flex max-w-md items-center gap-2 rounded-full p-1.5"
          >
            <Search className="ml-3 size-5 shrink-0 text-slate-400" />
            <input
              name="q" type="search" placeholder="Marca, modelo..."
              aria-label="Buscar vehículos"
              className="h-10 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400"
            />
            <button type="submit" className="glow-brand h-10 shrink-0 rounded-full bg-brand px-5 text-sm font-medium text-white transition hover:brightness-110">
              Buscar
            </button>
          </motion.form>

          <motion.div
            initial="hidden" animate="show" custom={4} variants={fadeUp}
            className="mt-4 flex flex-wrap gap-2"
          >
            {QUICK_FILTERS.map((f) => (
              <Link
                key={f.label}
                href={f.href}
                className="glass-dark inline-flex items-center rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-brand/60 hover:text-white"
              >
                {f.label}
              </Link>
            ))}
          </motion.div>

          <motion.div
            initial="hidden" animate="show" custom={5} variants={fadeUp}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <WhatsappButton numero={a.whatsapp} mensaje={mensajeGeneral(a)} label="Asesoría por WhatsApp" size="lg" />
            <Link href="/catalogo" className="glass-dark inline-flex h-13 items-center gap-1.5 rounded-full px-7 text-base font-medium text-white transition hover:bg-white/10">
              Ver catálogo <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        </div>

        {/* Visual: auto flotando */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 size-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-3xl" />
          <div className="animate-float relative aspect-[5/4]">
            <Image
              src="/hero-car.webp"
              alt="Tu próximo auto en AgentBot Cars"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="object-contain drop-shadow-2xl"
            />
          </div>
          <div className="glass-dark absolute -bottom-2 left-2 rounded-2xl p-4 text-white">
            <p className="text-xs text-slate-300">Destacado de la semana</p>
            <p className="font-heading text-sm font-semibold">{destacado.marca} {destacado.modelo} {destacado.anio}</p>
            <p className="font-mono text-lg font-semibold text-electric">{formatPrecio(destacado.precio, destacado.moneda)}</p>
          </div>
          <div className="glass-dark absolute -right-2 top-6 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white">
            <Star className="size-3.5 fill-accent-warm text-accent-warm" /> Garantía incluida
          </div>
        </motion.div>
      </div>
    </section>
  );
}
