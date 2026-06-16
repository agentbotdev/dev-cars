import "server-only";
import { promises as fs } from "node:fs";
import { docPaths } from "../../fs/paths";
import { parseBacklog } from "../markdown/parse-backlog";
import { updateBacklogContent } from "../markdown/serialize-backlog";
import type { TasksRepository } from "../repository";
import type { EstadoTarea, Task } from "../types";

/**
 * Adaptador local: lee de BACKLOG.md y escribe de vuelta (bidireccional).
 * La escritura es quirúrgica (ver serialize-backlog) → no rompe el formato.
 */
export class MarkdownTasksRepository implements TasksRepository {
  getTasks(): Promise<Task[]> {
    return parseBacklog();
  }

  async updateTaskStatus(
    id: string,
    estado: EstadoTarea,
  ): Promise<{ ok: boolean }> {
    let md: string;
    try {
      md = await fs.readFile(docPaths.backlog, "utf-8");
    } catch {
      return { ok: false };
    }
    const { content, changed } = updateBacklogContent(md, id, estado);
    if (changed) await fs.writeFile(docPaths.backlog, content, "utf-8");
    return { ok: changed };
  }
}
