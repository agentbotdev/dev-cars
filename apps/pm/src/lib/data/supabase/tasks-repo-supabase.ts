import "server-only";
import { promises as fs } from "node:fs";
import { docPaths } from "../../fs/paths";
import { createServiceClient } from "../../supabase/server";
import { parseBacklog } from "../markdown/parse-backlog";
import { updateBacklogContent } from "../markdown/serialize-backlog";
import type { TasksRepository } from "../repository";
import type { Carril, EstadoTarea, Prioridad, Task } from "../types";

interface Row {
  id: string;
  titulo: string;
  carril: Carril;
  epica: string;
  prioridad: Prioridad | null;
  estado: EstadoTarea;
  dependencias: string[] | null;
  notas: string | null;
  orden: number;
}

function rowToTask(r: Row): Task {
  return {
    id: r.id,
    titulo: r.titulo,
    carril: r.carril,
    epica: r.epica,
    prioridad: r.prioridad,
    estado: r.estado,
    dependencias: r.dependencias ?? [],
    notas: r.notas ?? "",
    extra: {},
  };
}

/**
 * Adaptador Supabase del TasksRepository (acceso server-side, service_role).
 * - getTasks: lee pma_tasks; si está vacío, se auto-siembra desde el BACKLOG.md (lazy seed).
 * - updateTaskStatus: escribe en Supabase + registra actividad + espeja al BACKLOG.md
 *   (mantiene el .md como reflejo legible/versionable — el sync bidireccional sigue vivo).
 */
export class SupabaseTasksRepository implements TasksRepository {
  async getTasks(): Promise<Task[]> {
    const supa = createServiceClient();
    let { data } = await supa
      .from("pma_tasks")
      .select("*")
      .order("orden", { ascending: true })
      .order("id", { ascending: true });

    if (!data || data.length === 0) {
      await this.syncFromBacklog();
      ({ data } = await supa
        .from("pma_tasks")
        .select("*")
        .order("orden", { ascending: true })
        .order("id", { ascending: true }));
    }
    return (data ?? []).map((r) => rowToTask(r as Row));
  }

  async updateTaskStatus(
    id: string,
    estado: EstadoTarea,
  ): Promise<{ ok: boolean }> {
    const supa = createServiceClient();
    const { data, error } = await supa
      .from("pma_tasks")
      .update({ estado })
      .eq("id", id)
      .select("id");

    if (error || !data || data.length === 0) return { ok: false };

    await supa.from("pma_activity").insert({
      task_id: id,
      tipo: "status_change",
      detalle: { estado },
      actor: "pm-app",
    });

    await this.mirrorToMarkdown(id, estado);
    return { ok: true };
  }

  /** Upsert de todas las tareas del BACKLOG.md a pma_tasks (seed / re-sync). */
  async syncFromBacklog(): Promise<number> {
    const tasks = await parseBacklog();
    if (!tasks.length) return 0;
    const supa = createServiceClient();
    const rows = tasks.map((t, i) => ({
      id: t.id,
      titulo: t.titulo,
      carril: t.carril,
      epica: t.epica,
      prioridad: t.prioridad,
      estado: t.estado,
      dependencias: t.dependencias,
      notas: t.notas,
      orden: i,
    }));
    const { error } = await supa
      .from("pma_tasks")
      .upsert(rows, { onConflict: "id" });
    return error ? 0 : rows.length;
  }

  private async mirrorToMarkdown(
    id: string,
    estado: EstadoTarea,
  ): Promise<void> {
    try {
      const md = await fs.readFile(docPaths.backlog, "utf-8");
      const { content, changed } = updateBacklogContent(md, id, estado);
      if (changed) await fs.writeFile(docPaths.backlog, content, "utf-8");
    } catch {
      /* best-effort: si falla el mirror, el estado ya quedó en Supabase */
    }
  }
}
