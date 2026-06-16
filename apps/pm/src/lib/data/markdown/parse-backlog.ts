import "server-only";
import { promises as fs } from "node:fs";
import { docPaths } from "../../fs/paths";
import type { Carril, Task } from "../types";
import {
  cleanInline,
  headerIndex,
  mapEstado,
  mapPrioridad,
  parseSections,
} from "./tables";

const ID_RE = /^[HA]-?\d+/i;
const DEP_RE = /\b[HA]-\d+\b/g;

function detectCarril(heading: string): Carril | null {
  if (/🧑|human/i.test(heading)) return "humana";
  if (/🤖|agente/i.test(heading)) return "agente";
  return null;
}

function extractEpica(heading: string): string {
  const m = /[ée]pica:\s*([^(—]+)/i.exec(heading);
  if (m) return cleanInline(m[1]).trim();
  return cleanInline(
    heading
      .replace(/[🧑🤖]/g, "")
      .replace(/tareas/i, "")
      .replace(/—.*/, "")
      .trim(),
  );
}

function extractDeps(...sources: string[]): string[] {
  const found = new Set<string>();
  for (const s of sources) {
    const matches = s.match(DEP_RE);
    if (matches) matches.forEach((m) => found.add(m));
  }
  return [...found];
}

/** Parsea un string de BACKLOG.md a Task[] (sin tocar fs — testeable). */
export function parseBacklogContent(md: string): Task[] {
  const sections = parseSections(md);
  const tasks: Task[] = [];
  let carril: Carril = "agente";
  let epica = "General";

  for (const section of sections) {
    const detected = detectCarril(section.heading);
    if (detected) {
      carril = detected;
      epica = extractEpica(section.heading) || "General";
    }

    for (const table of section.tables) {
      const idIdx = headerIndex(table.headers, ["id"]);
      const titIdx = headerIndex(table.headers, ["tarea", "titulo", "título"]);
      if (idIdx < 0 || titIdx < 0) continue;
      const estIdx = headerIndex(table.headers, ["estado"]);
      const priIdx = headerIndex(table.headers, ["prioridad"]);
      const notIdx = headerIndex(table.headers, ["notas", "nota"]);
      const depIdx = headerIndex(table.headers, ["depende", "dependencia"]);

      for (const row of table.rows) {
        const id = cleanInline(row[idIdx] ?? "").trim();
        if (!ID_RE.test(id)) continue;
        const notas = notIdx >= 0 ? cleanInline(row[notIdx] ?? "") : "";
        const depRaw = depIdx >= 0 ? (row[depIdx] ?? "") : "";
        tasks.push({
          id,
          titulo: cleanInline(row[titIdx] ?? ""),
          carril,
          epica,
          prioridad: priIdx >= 0 ? mapPrioridad(row[priIdx] ?? "") : null,
          estado: estIdx >= 0 ? mapEstado(row[estIdx] ?? "") : "pendiente",
          dependencias: extractDeps(depRaw),
          notas,
          extra: {},
        });
      }
    }
  }
  return tasks;
}

/** Lee BACKLOG.md del disco y lo parsea. Devuelve [] si no existe. */
export async function parseBacklog(): Promise<Task[]> {
  try {
    const md = await fs.readFile(docPaths.backlog, "utf-8");
    return parseBacklogContent(md);
  } catch {
    return [];
  }
}
