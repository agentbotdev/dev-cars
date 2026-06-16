import "server-only";
import { MarkdownTasksRepository } from "./local/tasks-repo-markdown";
import type { TasksRepository } from "./repository";

/**
 * Factory del repositorio de tareas.
 *
 * Hoy: adaptador local (markdown bidireccional) — MVP sin backend.
 * Mañana: `new SupabaseTasksRepository()` (Realtime). Se cambia SOLO acá;
 * la UI, que depende de la interfaz `TasksRepository`, no se entera.
 */
export function getTasksRepository(): TasksRepository {
  return new MarkdownTasksRepository();
}
