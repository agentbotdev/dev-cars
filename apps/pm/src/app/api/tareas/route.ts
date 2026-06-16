import { NextResponse, type NextRequest } from "next/server";
import { getTasksRepository } from "@/lib/data";
import { ESTADOS, type EstadoTarea } from "@/lib/data/types";

export const dynamic = "force-dynamic";

/**
 * PATCH /api/tareas — sync bidireccional.
 * Cambia el estado de una tarea y lo reescribe en BACKLOG.md (vía el repository).
 */
export async function PATCH(req: NextRequest) {
  let body: { id?: unknown; estado?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  const estado = body.estado as EstadoTarea;

  if (!id || !ESTADOS.includes(estado)) {
    return NextResponse.json(
      { error: "Se requiere `id` y un `estado` válido." },
      { status: 400 },
    );
  }

  const result = await getTasksRepository().updateTaskStatus(id, estado);
  if (!result.ok) {
    return NextResponse.json(
      { error: `No se encontró la tarea ${id} en el backlog.` },
      { status: 404 },
    );
  }
  return NextResponse.json({ ok: true });
}
