// Copia el contenido del mission control (docs .md + engram) DENTRO de apps/pm/content/
// para que viaje al deploy de Vercel (donde el filesystem del proyecto raíz no existe).
// Defensivo: si no encuentra la fuente (ej. en Vercel), no toca el content/ ya commiteado.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";

const APP = process.cwd();
const CONTENT = path.join(APP, "content");

function findRoot(start) {
  let d = start;
  for (let i = 0; i < 6; i++) {
    if (existsSync(path.join(d, "tareas", "BACKLOG.md"))) return d;
    const p = path.dirname(d);
    if (p === d) break;
    d = p;
  }
  return null;
}

const ROOT = findRoot(APP);
if (!ROOT) {
  console.log("[sync-content] fuente no encontrada; uso content/ existente");
  process.exit(0);
}

function copyTree(src, dst, exts) {
  if (!existsSync(src)) return;
  mkdirSync(dst, { recursive: true });
  for (const name of readdirSync(src)) {
    const s = path.join(src, name);
    const d = path.join(dst, name);
    if (statSync(s).isDirectory()) copyTree(s, d, exts);
    else if (!exts || exts.some((e) => name.toLowerCase().endsWith(e)))
      copyFileSync(s, d);
  }
}

try {
  mkdirSync(path.join(CONTENT, "tareas"), { recursive: true });
  copyFileSync(
    path.join(ROOT, "tareas", "BACKLOG.md"),
    path.join(CONTENT, "tareas", "BACKLOG.md"),
  );
  copyTree(path.join(ROOT, "docs"), path.join(CONTENT, "docs"), [".md"]);
  copyTree(path.join(ROOT, "handoffs"), path.join(CONTENT, "handoffs"), [".md"]);
  copyTree(
    path.join(ROOT, "errores-y-fixes"),
    path.join(CONTENT, "errores-y-fixes"),
    [".md"],
  );
  copyTree(
    path.join(ROOT, "deuda-tecnica"),
    path.join(CONTENT, "deuda-tecnica"),
    [".md"],
  );
  console.log("[sync-content] docs copiados a content/");
} catch (e) {
  console.log("[sync-content] copia falló:", e.message);
}

try {
  const dbPath =
    process.env.ENGRAM_DB_PATH || path.join(os.homedir(), ".engram", "engram.db");
  if (existsSync(dbPath)) {
    const { DatabaseSync } = await import("node:sqlite");
    const db = new DatabaseSync(dbPath, { readOnly: true });
    const rows = db
      .prepare(
        `SELECT id, type, title, content, created_at AS createdAt, topic_key AS topicKey
         FROM observations WHERE project = ? AND deleted_at IS NULL
         ORDER BY datetime(created_at) DESC LIMIT 200`,
      )
      .all(process.env.ENGRAM_PROJECT || "agentbot-autos");
    db.close();
    mkdirSync(CONTENT, { recursive: true });
    writeFileSync(path.join(CONTENT, "engram.json"), JSON.stringify(rows), "utf-8");
    console.log("[sync-content] engram export:", rows.length);
  } else {
    console.log("[sync-content] engram.db no encontrado; skip");
  }
} catch (e) {
  console.log("[sync-content] engram export falló:", e.message);
}
