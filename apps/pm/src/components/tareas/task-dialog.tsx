"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Pill } from "@/components/ui/badge";
import type { EstadoTarea, Task } from "@/lib/data/types";
import { CARRIL_META, ESTADO_META, ESTADO_ORDER, PRIORIDAD_META } from "@/lib/estados";
import { cn } from "@/lib/utils";

export function TaskDialog({
  task,
  pending,
  onClose,
  onChangeEstado,
}: {
  task: Task | null;
  pending: boolean;
  onClose: () => void;
  onChangeEstado: (id: string, estado: EstadoTarea) => void;
}) {
  return (
    <Dialog.Root open={!!task} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm" />
        <Dialog.Content className="glass-2 fixed top-1/2 left-1/2 z-50 w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] p-6 focus:outline-none">
          {task && (
            <>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Pill>{task.id}</Pill>
                  <span className={cn("text-sm", CARRIL_META[task.carril].text)}>
                    {CARRIL_META[task.carril].emoji}{" "}
                    {CARRIL_META[task.carril].label}
                  </span>
                </div>
                <Dialog.Close className="rounded-full p-1.5 text-ink-faint transition-colors hover:bg-white/10 hover:text-ink">
                  <X className="h-4 w-4" />
                </Dialog.Close>
              </div>

              <Dialog.Title className="mt-3 text-lg leading-snug font-semibold text-ink">
                {task.titulo}
              </Dialog.Title>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-dim">
                <span className="rounded-full bg-white/[0.06] px-2.5 py-1">
                  {task.epica}
                </span>
                {task.prioridad && (
                  <span
                    className={cn(
                      "rounded-full bg-white/[0.06] px-2.5 py-1 font-medium",
                      PRIORIDAD_META[task.prioridad].text,
                    )}
                  >
                    Prioridad {PRIORIDAD_META[task.prioridad].label}
                  </span>
                )}
                {task.dependencias.length > 0 && (
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-1">
                    Depende de {task.dependencias.join(", ")}
                  </span>
                )}
              </div>

              {task.notas && (
                <p className="mt-4 text-sm leading-relaxed text-ink-dim">
                  {task.notas}
                </p>
              )}

              <p className="mt-6 mb-2 text-xs tracking-wide text-ink-faint uppercase">
                Cambiar estado
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ESTADO_ORDER.map((e) => {
                  const m = ESTADO_META[e];
                  const active = task.estado === e;
                  return (
                    <button
                      key={e}
                      disabled={pending}
                      onClick={() => onChangeEstado(task.id, e)}
                      className={cn(
                        "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium ring-1 ring-inset transition disabled:opacity-50",
                        active
                          ? cn("glass-2", m.text, m.ring)
                          : "text-ink-dim ring-white/10 hover:bg-white/5 hover:text-ink",
                      )}
                    >
                      <span className={cn("h-2 w-2 rounded-full", m.dot)} />
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
