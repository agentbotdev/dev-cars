/**
 * Modelo de datos de la PM App.
 * Todo refleja la fuente de verdad markdown del mission control (docs/, tareas/, handoffs/...).
 * Tipos puros (sin imports de Node) → seguros para importar desde Client Components.
 */

// ---------------------------------------------------------------------------
// Estados compartidos
// ---------------------------------------------------------------------------

/** Estado de una tarea o hito. Mapea los emojis ⬜🟦✅⛔ del markdown. */
export type EstadoTarea = "pendiente" | "en_curso" | "hecho" | "bloqueado";

export type Prioridad = "alta" | "media" | "baja";

/** Carril del Kanban: tareas humanas (Nacho/Sami) vs de agentes (Claude Code/IDEs). */
export type Carril = "humana" | "agente";

export const ESTADOS: EstadoTarea[] = [
  "pendiente",
  "en_curso",
  "hecho",
  "bloqueado",
];

// ---------------------------------------------------------------------------
// Tareas (BACKLOG.md)
// ---------------------------------------------------------------------------

export interface Task {
  /** ID estable: H-01 (humana) / A-40 (agente). Clave para el sync bidireccional. */
  id: string;
  titulo: string;
  carril: Carril;
  /** Épica / sección del backlog a la que pertenece (ej. "Caballito de Troya"). */
  epica: string;
  prioridad: Prioridad | null;
  estado: EstadoTarea;
  /** IDs de los que depende (ej. ["H-03"]). */
  dependencias: string[];
  notas: string;
  /** Resto de celdas de la fila, por si la tabla tiene columnas extra. */
  extra: Record<string, string>;
}

// ---------------------------------------------------------------------------
// Fases del proyecto (docs/00 + docs/01)
// ---------------------------------------------------------------------------

export interface Phase {
  /** Slug: "enganche" | "fase-1" ... */
  id: string;
  nombre: string;
  /** "USD 500", "USD 1.000"... */
  monto: string;
  entregable: string;
  /** Avance 0–100 calculado desde el roadmap/tareas. */
  avance: number;
  estado: EstadoTarea;
}

// ---------------------------------------------------------------------------
// Roadmap / Timelapse (docs/04)
// ---------------------------------------------------------------------------

export interface Milestone {
  /** H0..H7 */
  id: string;
  nombre: string;
  dependeDe: string[];
  estado: EstadoTarea;
}

export interface SprintItem {
  texto: string;
  estado: EstadoTarea;
}

export interface Sprint {
  nombre: string;
  /** Rango legible: "16–29 jun". */
  rango: string;
  /** Hitos asociados (texto libre del doc, ej. "H0 → H1"). */
  hito: string;
  items: SprintItem[];
}

// ---------------------------------------------------------------------------
// Objetivos y KPIs (docs/03)
// ---------------------------------------------------------------------------

export type CategoriaObjetivo =
  | "producto"
  | "negocio"
  | "proceso"
  | "desarrollo";

export interface Objective {
  /** O1, N1, D1, etc. */
  id: string;
  categoria: CategoriaObjetivo;
  texto: string;
  /** Cómo se mide (KPI asociado, texto del doc). */
  kpi: string;
}

export interface Kpi {
  nombre: string;
  definicion: string;
  /** Grupo: bot / vendedores / marketing / catálogo / proceso. */
  grupo: string;
}

// ---------------------------------------------------------------------------
// Decisiones pendientes (docs/decisiones/PENDIENTES.md)
// ---------------------------------------------------------------------------

export interface Decision {
  /** P-A, P-B... */
  id: string;
  tema: string;
  recomendacion: string;
  bloquea: string;
  /** Texto del estado tal cual el doc (incluye emoji). */
  estado: string;
  /** true si el estado indica que sigue abierto/bloqueante. */
  abierta: boolean;
}

// ---------------------------------------------------------------------------
// Bitácora (handoffs/ + docs/decisiones/ + errores-y-fixes/ + deuda-tecnica/)
// ---------------------------------------------------------------------------

export type TipoBitacora = "handoff" | "decision" | "error" | "deuda";

export interface LogEntry {
  tipo: TipoBitacora;
  /** Fecha extraída del nombre o contenido (YYYY-MM-DD) o null. */
  fecha: string | null;
  titulo: string;
  resumen: string;
  /** Ruta relativa al mission control, para referencia. */
  path: string;
}

// ---------------------------------------------------------------------------
// Memoria (engram SQLite)
// ---------------------------------------------------------------------------

export interface Observation {
  id: number;
  type: string;
  title: string;
  content: string;
  createdAt: string;
  topicKey: string | null;
}

// ---------------------------------------------------------------------------
// Salud del proyecto (derivado, para el Overview)
// ---------------------------------------------------------------------------

export interface ProjectHealth {
  totalTareas: number;
  hechas: number;
  enCurso: number;
  bloqueadas: number;
  pendientes: number;
  /** Avance global 0–100. */
  avance: number;
  decisionesAbiertas: number;
}
