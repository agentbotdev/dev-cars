import type { EstadoTarea, Prioridad } from "../types";

/**
 * Motor genérico de parsing de markdown del mission control.
 * Sin imports de Node → testeable de forma aislada (lógica pura).
 */

export interface MarkdownTable {
  headers: string[];
  rows: string[][];
}

export interface Section {
  heading: string;
  level: number;
  tables: MarkdownTable[];
  /** Texto plano (no tabla, no heading) de la sección. */
  body: string;
}

export const isTableLine = (l: string): boolean => l.trim().startsWith("|");

/** Una línea separadora de tabla: |---|---| (con o sin :). */
export const isSeparatorLine = (l: string): boolean =>
  /^\s*\|?[\s:|-]+\|?\s*$/.test(l) && l.includes("-") && !/[a-zA-Z0-9]/.test(l);

/** Parte una fila "| a | b |" en ["a","b"] (sin los bordes vacíos). */
export function splitCells(line: string): string[] {
  let t = line.trim();
  if (t.startsWith("|")) t = t.slice(1);
  if (t.endsWith("|")) t = t.slice(0, -1);
  return t.split("|").map((c) => c.trim());
}

/** Limpia markdown inline: **bold**, *italic*, `code`, [txt](url) → txt. */
export function cleanInline(s: string): string {
  return s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

/** Mapea el estado textual/emoji (⬜🟦✅⛔) a EstadoTarea. */
export function mapEstado(raw: string): EstadoTarea {
  const s = raw.trim();
  if (s.includes("✅") || /\b(hecho|aplicado|confirmado|listo|done)\b/i.test(s))
    return "hecho";
  if (
    s.includes("🟦") ||
    /\b(en curso|en progreso|continuo|wip)\b/i.test(s)
  )
    return "en_curso";
  if (s.includes("⛔") || /\bbloquead/i.test(s)) return "bloqueado";
  return "pendiente";
}

/** Mapea prioridad textual/emoji (🔴🟠🟢) a Prioridad. */
export function mapPrioridad(raw: string): Prioridad | null {
  const s = raw.toLowerCase();
  if (/🔴|alta/.test(s)) return "alta";
  if (/🟠|🟡|media/.test(s)) return "media";
  if (/🟢|baja/.test(s)) return "baja";
  return null;
}

/** Encuentra el índice de la 1ª columna cuyo header incluye alguno de los nombres. */
export function headerIndex(headers: string[], names: string[]): number {
  const lower = headers.map((h) => cleanInline(h).toLowerCase());
  for (const n of names) {
    const idx = lower.findIndex((h) => h.includes(n));
    if (idx >= 0) return idx;
  }
  return -1;
}

/** Extrae todas las tablas de un documento markdown. */
export function parseTables(md: string): MarkdownTable[] {
  return parseSections(md).flatMap((s) => s.tables);
}

/**
 * Parsea el documento en secciones (por heading #..######), recolectando
 * las tablas y el texto plano de cada una.
 */
export function parseSections(md: string): Section[] {
  const lines = md.split(/\r?\n/);
  const sections: Section[] = [];
  let current: Section = { heading: "", level: 0, tables: [], body: "" };
  const bodyLines: string[] = [];

  const flushBody = () => {
    current.body = bodyLines.join("\n").trim();
    bodyLines.length = 0;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) {
      flushBody();
      sections.push(current);
      current = {
        heading: h[2].trim(),
        level: h[1].length,
        tables: [],
        body: "",
      };
      i++;
      continue;
    }
    if (
      isTableLine(line) &&
      i + 1 < lines.length &&
      isSeparatorLine(lines[i + 1])
    ) {
      const headers = splitCells(line);
      i += 2; // saltar header + separador
      const rows: string[][] = [];
      while (i < lines.length && isTableLine(lines[i]) && !isSeparatorLine(lines[i])) {
        rows.push(splitCells(lines[i]));
        i++;
      }
      current.tables.push({ headers, rows });
      continue;
    }
    if (line.trim()) bodyLines.push(line);
    i++;
  }
  flushBody();
  sections.push(current);
  return sections.filter((s) => s.heading || s.tables.length || s.body);
}
