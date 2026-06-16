import type { Carril, EstadoTarea } from "./data/types";

/** Metadata visual de cada estado (compartida por todas las vistas). */
export const ESTADO_META: Record<
  EstadoTarea,
  { label: string; text: string; dot: string; ring: string; emoji: string }
> = {
  pendiente: {
    label: "Pendiente",
    text: "text-ink-dim",
    dot: "bg-white/35",
    ring: "ring-white/15",
    emoji: "⬜",
  },
  en_curso: {
    label: "En curso",
    text: "text-blue",
    dot: "bg-blue",
    ring: "ring-blue/40",
    emoji: "🟦",
  },
  hecho: {
    label: "Hecho",
    text: "text-green",
    dot: "bg-green",
    ring: "ring-green/40",
    emoji: "✅",
  },
  bloqueado: {
    label: "Bloqueado",
    text: "text-red",
    dot: "bg-red",
    ring: "ring-red/40",
    emoji: "⛔",
  },
};

export const ESTADO_ORDER: EstadoTarea[] = [
  "pendiente",
  "en_curso",
  "hecho",
  "bloqueado",
];

/** Metadata visual de cada carril del Kanban. */
export const CARRIL_META: Record<
  Carril,
  { label: string; sub: string; emoji: string; text: string; from: string }
> = {
  humana: {
    label: "Humanas",
    sub: "Nacho / Sami",
    emoji: "🧑",
    text: "text-teal",
    from: "from-teal/25",
  },
  agente: {
    label: "Agentes",
    sub: "Claude Code · IDEs",
    emoji: "🤖",
    text: "text-purple",
    from: "from-purple/25",
  },
};

export const PRIORIDAD_META = {
  alta: { label: "Alta", text: "text-red", dot: "bg-red" },
  media: { label: "Media", text: "text-orange", dot: "bg-orange" },
  baja: { label: "Baja", text: "text-green", dot: "bg-green" },
} as const;
