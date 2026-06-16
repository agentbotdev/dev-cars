import "server-only";
import { existsSync } from "node:fs";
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

/**
 * Lee las observaciones de engram (SQLite) en modo readOnly.
 * Usa node:sqlite nativo (Node 24+) → cero dependencias.
 * Devuelve [] si la DB no existe o falla (la app no se rompe sin engram).
 */
export function readObservations(limit = 120): Observation[] {
  if (!existsSync(ENGRAM_DB_PATH)) return [];
  let db: DatabaseSync | null = null;
  try {
    db = new DatabaseSync(ENGRAM_DB_PATH, { readOnly: true });
    const stmt = db.prepare(
      `SELECT id, type, title, content,
              created_at AS createdAt, topic_key AS topicKey
         FROM observations
        WHERE project = ? AND deleted_at IS NULL
        ORDER BY datetime(created_at) DESC
        LIMIT ?`,
    );
    const rows = stmt.all(ENGRAM_PROJECT, limit) as unknown as Row[];
    return rows.map((r) => ({
      id: Number(r.id),
      type: String(r.type),
      title: String(r.title),
      content: String(r.content),
      createdAt: String(r.createdAt),
      topicKey: r.topicKey ? String(r.topicKey) : null,
    }));
  } catch {
    return [];
  } finally {
    db?.close();
  }
}
