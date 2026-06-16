import type { EstadoTarea, Task } from "./types";

/**
 * Puerto del repositorio de tareas (Repository Pattern).
 * La UI depende SOLO de esta interfaz, nunca de una DB concreta.
 *
 * Adaptador actual: markdown bidireccional (local).
 * Adaptador futuro: Supabase Realtime — se swappea en el factory (index.ts)
 * sin tocar ni una línea de UI.
 */
export interface TasksRepository {
  getTasks(): Promise<Task[]>;
  updateTaskStatus(id: string, estado: EstadoTarea): Promise<{ ok: boolean }>;
}
