import "server-only";
import { hasSupabaseConfig } from "../supabase/server";
import { MarkdownTasksRepository } from "./local/tasks-repo-markdown";
import { SupabaseTasksRepository } from "./supabase/tasks-repo-supabase";
import type { TasksRepository } from "./repository";

/**
 * Factory del repositorio de tareas (feature-flag por entorno).
 *
 * - Con `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` → adaptador Supabase
 *   (estado en pma_tasks, Realtime-ready, + mirror al BACKLOG.md).
 * - Sin esas env vars → adaptador local (markdown bidireccional) — el MVP por default.
 *
 * La UI depende solo de la interfaz `TasksRepository`: el swap es transparente.
 */
export function getTasksRepository(): TasksRepository {
  return hasSupabaseConfig()
    ? new SupabaseTasksRepository()
    : new MarkdownTasksRepository();
}
