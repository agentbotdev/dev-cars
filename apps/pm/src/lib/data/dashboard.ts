import "server-only";
import { parseBacklog } from "./markdown/parse-backlog";
import { parseFases } from "./markdown/parse-fases";
import { parsePendientes } from "./markdown/parse-pendientes";
import { parseRoadmap } from "./markdown/parse-roadmap";
import type {
  Decision,
  EstadoTarea,
  Milestone,
  Phase,
  ProjectHealth,
  Sprint,
  Task,
} from "./types";

function avanceEpica(tasks: Task[], match: RegExp): number {
  const subset = tasks.filter((t) => match.test(t.epica));
  if (!subset.length) return 0;
  const hechas = subset.filter((t) => t.estado === "hecho").length;
  return Math.round((hechas / subset.length) * 100);
}

function estadoDeAvance(avance: number): EstadoTarea {
  if (avance >= 100) return "hecho";
  if (avance > 0) return "en_curso";
  return "pendiente";
}

export function computeHealth(
  tasks: Task[],
  decisionesAbiertas: number,
): ProjectHealth {
  const by = (e: EstadoTarea) => tasks.filter((t) => t.estado === e).length;
  const total = tasks.length;
  const hechas = by("hecho");
  return {
    totalTareas: total,
    hechas,
    enCurso: by("en_curso"),
    bloqueadas: by("bloqueado"),
    pendientes: by("pendiente"),
    avance: total ? Math.round((hechas / total) * 100) : 0,
    decisionesAbiertas,
  };
}

export interface DashboardData {
  tasks: Task[];
  phases: Phase[];
  health: ProjectHealth;
  decisiones: Decision[];
  decisionesAbiertas: Decision[];
  bloqueadas: Task[];
  milestones: Milestone[];
  sprints: Sprint[];
  proximosHitos: Milestone[];
}

/** Agrega todo lo que necesita el Overview, cruzando las fuentes markdown. */
export async function getDashboard(): Promise<DashboardData> {
  const [tasks, fases, decisiones, roadmap] = await Promise.all([
    parseBacklog(),
    parseFases(),
    parsePendientes(),
    parseRoadmap(),
  ]);

  const decisionesAbiertas = decisiones.filter((d) => d.abierta);
  const health = computeHealth(tasks, decisionesAbiertas.length);

  const phases: Phase[] = fases.map((p) => {
    const avance = /enganch|caballito/i.test(p.nombre)
      ? avanceEpica(tasks, /caballito/i)
      : 0;
    return { ...p, avance, estado: estadoDeAvance(avance) };
  });

  const bloqueadas = tasks.filter((t) => t.estado === "bloqueado");
  const proximosHitos = roadmap.milestones
    .filter((m) => m.estado !== "hecho")
    .slice(0, 4);

  return {
    tasks,
    phases,
    health,
    decisiones,
    decisionesAbiertas,
    bloqueadas,
    milestones: roadmap.milestones,
    sprints: roadmap.sprints,
    proximosHitos,
  };
}
