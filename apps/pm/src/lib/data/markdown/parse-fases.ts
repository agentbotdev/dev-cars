import "server-only";
import { promises as fs } from "node:fs";
import { docPaths } from "../../fs/paths";
import type { Phase } from "../types";
import { cleanInline, headerIndex, parseTables } from "./tables";

function slug(s: string): string {
  return cleanInline(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Parsea la tabla de fases del doc 01 a Phase[] (avance/estado los setea el aggregator). */
export function parseFasesContent(md: string): Phase[] {
  const phases: Phase[] = [];
  for (const t of parseTables(md)) {
    const momIdx = headerIndex(t.headers, ["momento", "fase"]);
    const entIdx = headerIndex(t.headers, ["entregable"]);
    if (momIdx < 0 || entIdx < 0) continue;
    const monIdx = headerIndex(t.headers, ["monto"]);
    for (const row of t.rows) {
      const nombre = cleanInline(row[momIdx] ?? "");
      if (!nombre || /total/i.test(nombre)) continue;
      phases.push({
        id: slug(nombre),
        nombre,
        monto: monIdx >= 0 ? cleanInline(row[monIdx] ?? "") : "",
        entregable: entIdx >= 0 ? cleanInline(row[entIdx] ?? "") : "",
        avance: 0,
        estado: "pendiente",
      });
    }
    break; // solo la primera tabla (la de fases/cobro)
  }
  return phases;
}

export async function parseFases(): Promise<Phase[]> {
  try {
    return parseFasesContent(await fs.readFile(docPaths.fases, "utf-8"));
  } catch {
    return [];
  }
}
