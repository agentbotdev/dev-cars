// Agencia DEMO (mock). Marca ficticia para mostrar el Caballito.
// Branding configurable: cuando se conecte Supabase, esto viene de `agencias`.
// ⚠️ Datos inventados — el WhatsApp es un placeholder demo, NO un número real.

import type { Agencia } from "@/types";

export const AGENCIA_DEMO: Agencia = {
  id: "demo-nomada",
  slug: "nomada-autos",
  nombre: "AgentBot Cars",
  tagline: "Comprá tu próximo auto, sin vueltas.",
  logoTexto: "AgentBot",
  colores: {
    // iOS-clean: un solo acento azul marino. Multi-tenant: cada agencia lo pisa.
    brand: "oklch(0.52 0.105 256)",
    brandForeground: "#ffffff",
    accent: "oklch(0.80 0.09 78)",
  },
  // Placeholder demo (Córdoba). Reemplazar por el número real de la agencia.
  whatsapp: "5493510000000",
  email: "hola@nomada-autos.com",
  direccion: "Av. Colón 1500",
  ciudad: "Córdoba, Argentina",
  horario: "Lun a Vie 9 a 19 hs · Sáb 9 a 13 hs",
  redes: {
    instagram: "https://instagram.com/nomada.autos",
    facebook: "https://facebook.com/nomada.autos",
  },
  anios_experiencia: 12,
  autos_vendidos: 3200,
  financiacion: [
    {
      id: "prendario",
      nombre: "Crédito prendario",
      entidad: "Banco / Financiera",
      cuotas: [12, 24, 36, 48, 60],
      tasa_anual: 0.59,
      anticipo_min_pct: 0.3,
    },
    {
      id: "plan-agencia",
      nombre: "Plan Agencia",
      entidad: "NÓMADA Autos",
      cuotas: [6, 12, 18, 24],
      tasa_anual: 0.45,
      anticipo_min_pct: 0.4,
    },
  ],
};
