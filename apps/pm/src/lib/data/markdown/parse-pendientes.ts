import "server-only";
import { promises as fs } from "node:fs";
import { docPaths } from "../../fs/paths";
import type { Decision } from "../types";
import { cleanInline, headerIndex, parseTables } from "./tables";

/** Parsea PENDIENTES.md a Decision[] (incluye P-x y T-x). */
export function parsePendientesContent(md: string): Decision[] {
  const out: Decision[] = [];
  for (const t of parseTables(md)) {
    const idIdx = headerIndex(t.headers, ["id"]);
    const temaIdx = headerIndex(t.headers, ["tema"]);
    if (idIdx < 0 || temaIdx < 0) continue;
    const recIdx = headerIndex(t.headers, ["recomendaci", "opciones"]);
    const blqIdx = headerIndex(t.headers, ["bloquea", "cuándo", "cuando"]);
    const estIdx = headerIndex(t.headers, ["estado"]);
    for (const row of t.rows) {
      const id = cleanInline(row[idIdx] ?? "").trim();
      if (!/^[PT]-/i.test(id)) continue;
      const estado = estIdx >= 0 ? cleanInline(row[estIdx] ?? "") : "";
      const rawEstado = estIdx >= 0 ? (row[estIdx] ?? "") : "";
      out.push({
        id,
        tema: cleanInline(row[temaIdx] ?? ""),
        recomendacion: recIdx >= 0 ? cleanInline(row[recIdx] ?? "") : "",
        bloquea: blqIdx >= 0 ? cleanInline(row[blqIdx] ?? "") : "",
        estado,
        abierta: /🔴|🟡|abierto|parcial/i.test(rawEstado + estado),
      });
    }
  }
  return out;
}

export async function parsePendientes(): Promise<Decision[]> {
  try {
    return parsePendientesContent(await fs.readFile(docPaths.pendientes, "utf-8"));
  } catch {
    return [];
  }
}
