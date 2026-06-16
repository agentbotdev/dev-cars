import "server-only";
import { promises as fs } from "node:fs";
import { docPaths } from "../../fs/paths";
import type { EstadoTarea, Milestone, Sprint, SprintItem } from "../types";
import { cleanInline, headerIndex, mapEstado, parseSections } from "./tables";

function aggregateEstado(estados: EstadoTarea[]): EstadoTarea {
  if (estados.length === 0) return "pendiente";
  if (estados.every((e) => e === "hecho")) return "hecho";
  if (estados.some((e) => e === "hecho" || e === "en_curso")) return "en_curso";
  if (estados.some((e) => e === "bloqueado")) return "bloqueado";
  return "pendiente";
}

function extractRango(s: string): string {
  const m = /\(([^)]+)\)/.exec(s);
  return m ? m[1].trim() : "";
}

export function parseRoadmapContent(md: string): {
  milestones: Milestone[];
  sprints: Sprint[];
} {
  const sections = parseSections(md);
  const milestones: Milestone[] = [];
  const sprints: Sprint[] = [];

  for (const section of sections) {
    // Tabla "Leyenda de hitos": | ID | Hito | Depende de |
    for (const table of section.tables) {
      const idIdx = headerIndex(table.headers, ["id"]);
      const hitoIdx = headerIndex(table.headers, ["hito"]);
      if (idIdx < 0 || hitoIdx < 0) continue;
      const depIdx = headerIndex(table.headers, ["depende"]);
      for (const row of table.rows) {
        const id = cleanInline(row[idIdx] ?? "").trim().toUpperCase();
        if (!/^H\d/.test(id)) continue;
        const depRaw = depIdx >= 0 ? cleanInline(row[depIdx] ?? "") : "";
        const dependeDe = (depRaw.match(/H\d/gi) ?? []).map((s) => s.toUpperCase());
        milestones.push({
          id,
          nombre: cleanInline(row[hitoIdx] ?? ""),
          dependeDe,
          estado: "pendiente",
        });
      }
    }

    // Sprints: heading "### Sprint N — ... · Hito Hx → Hy"
    if (/sprint\s+\d+/i.test(section.heading)) {
      const items: SprintItem[] = [];
      for (const raw of section.body.split("\n")) {
        const t = raw.trim();
        if (!/^[-*]\s/.test(t)) continue;
        const texto = cleanInline(
          t.replace(/^[-*]\s*/, "").replace(/[✅🟦⬜⛔]/g, ""),
        ).trim();
        if (texto) items.push({ texto, estado: mapEstado(t) });
      }
      const heading = cleanInline(section.heading);
      const hitoMatch = /·\s*hito\s*(.+)$/i.exec(heading);
      const nombre = heading.replace(/·.*/, "").trim();
      sprints.push({
        nombre,
        rango: extractRango(nombre),
        hito: hitoMatch ? hitoMatch[1].trim() : "",
        items,
      });
    }
  }

  // Estado de cada hito derivado de los sprints que lo mencionan
  for (const m of milestones) {
    const related = sprints.filter((s) => s.hito.toUpperCase().includes(m.id));
    m.estado = aggregateEstado(related.flatMap((s) => s.items).map((i) => i.estado));
  }

  return { milestones, sprints };
}

export async function parseRoadmap(): Promise<{
  milestones: Milestone[];
  sprints: Sprint[];
}> {
  try {
    return parseRoadmapContent(await fs.readFile(docPaths.roadmap, "utf-8"));
  } catch {
    return { milestones: [], sprints: [] };
  }
}
