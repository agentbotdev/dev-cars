import "server-only";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * Resolución de rutas del mission control.
 *
 * Estrategia "just works": todo se resuelve con fallbacks sensatos, así la app
 * corre sin que nadie tenga que crear un .env. Las env vars son override opcional.
 *
 * - MISSION_CONTROL_ROOT → carpeta raíz. Se busca hacia arriba desde el cwd por el
 *   marcador `tareas/BACKLOG.md` (robusto ante cambios de nivel de la app).
 * - ENGRAM_DB_PATH → SQLite de engram. Fallback: ~/.engram/engram.db
 * - ENGRAM_PROJECT → proyecto a mostrar en Memoria. Fallback: agentbot-autos
 */

function findRoot(start: string): string {
  let dir = start;
  for (let i = 0; i < 6; i++) {
    if (
      existsSync(path.join(dir, "tareas", "BACKLOG.md")) ||
      existsSync(path.join(dir, "docs", "00-vision-y-producto.md"))
    ) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  // Fallback Vercel: contenido bundleado dentro de la app (apps/pm/content/)
  const bundled = path.join(start, "content");
  if (existsSync(path.join(bundled, "tareas", "BACKLOG.md"))) return bundled;
  return path.resolve(start, "..", ".."); // fallback: <root>/apps/pm → <root>
}

export const MISSION_CONTROL_ROOT =
  process.env.MISSION_CONTROL_ROOT?.trim() || findRoot(process.cwd());

export const ENGRAM_DB_PATH =
  process.env.ENGRAM_DB_PATH?.trim() ||
  path.join(os.homedir(), ".engram", "engram.db");

export const ENGRAM_PROJECT =
  process.env.ENGRAM_PROJECT?.trim() || "agentbot-autos";

const root = (...segments: string[]) =>
  path.join(MISSION_CONTROL_ROOT, ...segments);

/** Rutas a los .md que son fuente de verdad. */
export const docPaths = {
  vision: root("docs", "00-vision-y-producto.md"),
  fases: root("docs", "01-fases-y-alcance.md"),
  arquitectura: root("docs", "02-arquitectura.md"),
  objetivos: root("docs", "03-objetivos-y-kpis.md"),
  roadmap: root("docs", "04-roadmap-timelapse.md"),
  modeloDatos: root("docs", "05-modelo-de-datos.md"),
  pendientes: root("docs", "decisiones", "PENDIENTES.md"),
  backlog: root("tareas", "BACKLOG.md"),
  erroresLog: root("errores-y-fixes", "LOG.md"),
  deudaRegistro: root("deuda-tecnica", "REGISTRO.md"),
} as const;

/** Carpetas que se recorren completas para la bitácora. */
export const docDirs = {
  handoffs: root("handoffs"),
  decisiones: root("docs", "decisiones"),
} as const;

/** Carpeta de datos mutables locales (metadata de tareas que no vive en el markdown). */
export const PM_DATA_DIR = path.join(process.cwd(), ".pm-data");
