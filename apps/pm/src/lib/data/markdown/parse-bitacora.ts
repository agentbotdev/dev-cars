import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { docDirs, docPaths, MISSION_CONTROL_ROOT } from "../../fs/paths";
import type { LogEntry, TipoBitacora } from "../types";

const DATE_RE = /(\d{4}-\d{2}-\d{2})/;

function firstHeading(md: string): string {
  const m = /^#\s+(.+)$/m.exec(md);
  return m ? m[1].trim() : "";
}

function resumen(md: string): string {
  const linea = /##\s*En una l[ií]nea\s*\n+([^\n]+)/i.exec(md);
  if (linea) return linea[1].trim();
  const body = md.replace(/^#.*$/m, "").trim();
  const firstPara = body
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l && !l.startsWith("#") && !l.startsWith(">") && !l.startsWith("|"));
  return firstPara ? firstPara.slice(0, 240) : "";
}

function rel(full: string): string {
  return path.relative(MISSION_CONTROL_ROOT, full).replace(/\\/g, "/");
}

async function readMdFiles(
  dir: string,
  filter: (name: string) => boolean,
): Promise<Array<{ name: string; full: string; content: string }>> {
  let names: string[];
  try {
    names = await fs.readdir(dir);
  } catch {
    return [];
  }
  const out: Array<{ name: string; full: string; content: string }> = [];
  for (const name of names) {
    if (!name.toLowerCase().endsWith(".md") || !filter(name)) continue;
    const full = path.join(dir, name);
    try {
      out.push({ name, full, content: await fs.readFile(full, "utf-8") });
    } catch {
      /* ignore */
    }
  }
  return out;
}

export async function parseBitacora(): Promise<LogEntry[]> {
  const entries: LogEntry[] = [];

  // Handoffs
  for (const f of await readMdFiles(
    docDirs.handoffs,
    (n) => /^handoff/i.test(n) && !/template/i.test(n),
  )) {
    entries.push({
      tipo: "handoff",
      fecha: DATE_RE.exec(f.name)?.[1] ?? DATE_RE.exec(f.content)?.[1] ?? null,
      titulo: firstHeading(f.content) || f.name.replace(/\.md$/i, ""),
      resumen: resumen(f.content),
      path: rel(f.full),
    });
  }

  // ADRs (decisiones)
  for (const f of await readMdFiles(
    docDirs.decisiones,
    (n) => /^adr/i.test(n) && !/template/i.test(n),
  )) {
    entries.push({
      tipo: "decision",
      fecha: DATE_RE.exec(f.content)?.[1] ?? null,
      titulo: firstHeading(f.content) || f.name.replace(/\.md$/i, ""),
      resumen: resumen(f.content),
      path: rel(f.full),
    });
  }

  // Errores (LOG.md) y Deuda (REGISTRO.md): una entrada por sección ##
  const singles: Array<[string, TipoBitacora]> = [
    [docPaths.erroresLog, "error"],
    [docPaths.deudaRegistro, "deuda"],
  ];
  for (const [file, tipo] of singles) {
    let content: string;
    try {
      content = await fs.readFile(file, "utf-8");
    } catch {
      continue;
    }
    const sections = content
      .split(/\n(?=##\s)/)
      .map((s) => s.trim())
      .filter(Boolean);
    let added = 0;
    for (const sec of sections) {
      const h = /^##\s+(.+)$/m.exec(sec);
      if (!h) continue;
      const titulo = h[1].trim();
      if (/plantilla|template|c[óo]mo (registrar|usar)|leyenda|formato/i.test(titulo))
        continue;
      entries.push({
        tipo,
        fecha: DATE_RE.exec(sec)?.[1] ?? null,
        titulo,
        resumen: resumen(sec),
        path: rel(file),
      });
      added++;
    }
    if (added === 0) {
      entries.push({
        tipo,
        fecha: null,
        titulo: firstHeading(content) || path.basename(file),
        resumen: "Sin entradas registradas todavía.",
        path: rel(file),
      });
    }
  }

  entries.sort((a, b) => (b.fecha ?? "").localeCompare(a.fecha ?? ""));
  return entries;
}
