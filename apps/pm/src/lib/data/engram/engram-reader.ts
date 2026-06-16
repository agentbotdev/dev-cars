import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { ENGRAM_DB_PATH, ENGRAM_PROJECT } from "../../fs/paths";
import type { Observation } from "../types";

interface Row {
  id: number;
  type: string;
  title: string;
  content: string;
  createdAt: string;
  topicKey: string | null;
}

function normalize(r: Row): Observation {
  return {
    id: Number(r.id),
    type: String(r.type),
    title: String(r.title),
    content: String(r.content),
    createdAt: String(r.createdAt),
    topicKey: r.topicKey ? String(r.topicKey) : null,
  };
}

function fromSqlite(limit: number): Observation[] {
  if (!existsSync(ENGRAM_DB_PATH)) return [];
  let db: DatabaseSync | null = null;
  try {
    db = new DatabaseSync(ENGRAM_DB_PATH, { readOnly: true });
    const rows = db
      .prepare(
        `SELECT id, type, title, content,
                created_at AS createdAt, topic_key AS topicKey
           FROM observations
          WHERE project = ? AND deleted_at IS NULL
          ORDER BY datetime(created_at) DESC
          LIMIT ?`,
      )
      .all(ENGRAM_PROJECT, limit) as unknown as Row[];
    return rows.map(normalize);
  } catch {
    return [];
  } finally {
    db?.close();
  }
}

/** Fallback bundleado (Vercel): apps/pm/content/engram.json generado en build. */
function fromBundle(limit: number): Observation[] {
  try {
    const p = path.join(process.cwd(), "content", "engram.json");
    if (!existsSync(p)) return [];
    const rows = JSON.parse(readFileSync(p, "utf-8")) as Row[];
    return rows.slice(0, limit).map(normalize);
  } catch {
    return [];
  }
}

/**
 * Observaciones de engram. Local: SQLite en vivo. Vercel: fallback a engram.json bundleado.
 * Nunca rompe (node:sqlite o el archivo pueden no existir).
 */
export function readObservations(limit = 120): Observation[] {
  const live = fromSqlite(limit);
  if (live.length) return live;
  return fromBundle(limit);
}
