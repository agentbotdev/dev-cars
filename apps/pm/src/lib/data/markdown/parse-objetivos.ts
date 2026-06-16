import "server-only";
import { promises as fs } from "node:fs";
import { docPaths } from "../../fs/paths";
import type { CategoriaObjetivo, Kpi, Objective } from "../types";
import { cleanInline, headerIndex, parseSections } from "./tables";

function categoriaFromHeading(h: string): CategoriaObjetivo | null {
  if (/producto/i.test(h)) return "producto";
  if (/negocio/i.test(h)) return "negocio";
  if (/proceso/i.test(h)) return "proceso";
  if (/desarrollo|proyecto/i.test(h)) return "desarrollo";
  return null;
}

export function parseObjetivosContent(md: string): {
  objectives: Objective[];
  kpis: Kpi[];
} {
  const sections = parseSections(md);
  const objectives: Objective[] = [];
  const kpis: Kpi[] = [];
  let lastCat: CategoriaObjetivo = "producto";

  for (const section of sections) {
    const cat = categoriaFromHeading(section.heading);
    if (cat) lastCat = cat;

    for (const table of section.tables) {
      const idIdx = headerIndex(table.headers, ["#", "etapa"]);
      const objIdx = headerIndex(table.headers, ["objetivo", "gap"]);
      const kpiIdx = headerIndex(table.headers, [
        "cómo se mide",
        "como se mide",
        "kpi",
        "definición",
        "definicion",
      ]);
      if (objIdx < 0 && idIdx < 0) continue;
      for (const row of table.rows) {
        const id = idIdx >= 0 ? cleanInline(row[idIdx] ?? "").trim() : "";
        const texto = objIdx >= 0 ? cleanInline(row[objIdx] ?? "") : "";
        if (!texto && !id) continue;
        objectives.push({
          id: id || "—",
          categoria: cat ?? lastCat,
          texto,
          kpi: kpiIdx >= 0 ? cleanInline(row[kpiIdx] ?? "") : "",
        });
      }
    }

    // Sección "D. KPIs operativos": bullets "**Grupo:** descripción"
    if (/operativos/i.test(section.heading) && section.body) {
      for (const line of section.body.split("\n")) {
        const m = /^[-*]\s*\*\*([^:*]+):\*\*\s*(.+)$/.exec(line.trim());
        if (m) {
          const grupo = cleanInline(m[1]);
          kpis.push({ grupo, nombre: grupo, definicion: cleanInline(m[2]) });
        }
      }
    }
  }
  return { objectives, kpis };
}

export async function parseObjetivos(): Promise<{
  objectives: Objective[];
  kpis: Kpi[];
}> {
  try {
    return parseObjetivosContent(await fs.readFile(docPaths.objetivos, "utf-8"));
  } catch {
    return { objectives: [], kpis: [] };
  }
}
