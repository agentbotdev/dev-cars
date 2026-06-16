"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { TaskCard } from "./task-card";
import { TaskDialog } from "./task-dialog";
import type { Carril, EstadoTarea, Task } from "@/lib/data/types";
import { ESTADO_META, ESTADO_ORDER } from "@/lib/estados";
import { cn } from "@/lib/utils";

type Filtro = "todas" | Carril;

export function KanbanBoard({ initialTasks }: { initialTasks: Task[] }) {
  const router = useRouter();
  const [tasks, setTasks] = useState(initialTasks);
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [selected, setSelected] = useState<Task | null>(null);
  const [saving, setSaving] = useState(false);
  const [, startTransition] = useTransition();

  // Tras router.refresh(), el server reentrega los datos frescos del .md
  useEffect(() => setTasks(initialTasks), [initialTasks]);

  async function changeEstado(id: string, estado: EstadoTarea) {
    const prev = tasks;
    setSaving(true);
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, estado } : t)));
    setSelected((s) => (s && s.id === id ? { ...s, estado } : s));
    try {
      const res = await fetch("/api/tareas", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, estado }),
      });
      if (!res.ok) throw new Error("patch failed");
      startTransition(() => router.refresh());
    } catch {
      setTasks(prev); // revertir si falla la escritura
    } finally {
      setSaving(false);
    }
  }

  const count = (c: Carril) => tasks.filter((t) => t.carril === c).length;
  const visible =
    filtro === "todas" ? tasks : tasks.filter((t) => t.carril === filtro);

  const filtros: { key: Filtro; label: string }[] = [
    { key: "todas", label: `Todas · ${tasks.length}` },
    { key: "humana", label: `🧑 Humanas · ${count("humana")}` },
    { key: "agente", label: `🤖 Agentes · ${count("agente")}` },
  ];

  return (
    <>
      <div className="glass mb-6 inline-flex gap-1 rounded-2xl p-1">
        {filtros.map((f) => (
          <button
            key={f.key}
            onClick={() => setFiltro(f.key)}
            className={cn(
              "relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors sm:px-4",
              filtro === f.key ? "text-ink" : "text-ink-dim hover:text-ink",
            )}
          >
            {filtro === f.key && (
              <motion.span
                layoutId="kanban-filter"
                className="absolute inset-0 rounded-xl bg-white/10 ring-1 ring-inset ring-white/15"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{f.label}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {ESTADO_ORDER.map((estado) => {
          const col = visible.filter((t) => t.estado === estado);
          const m = ESTADO_META[estado];
          return (
            <div key={estado} className="flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className={cn("h-2 w-2 rounded-full", m.dot)} />
                  <span className="text-sm font-semibold text-ink">
                    {m.label}
                  </span>
                </div>
                <span className="tabular text-xs text-ink-faint">
                  {col.length}
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                <AnimatePresence mode="popLayout" initial={false}>
                  {col.map((t) => (
                    <TaskCard
                      key={t.id}
                      task={t}
                      onClick={() => setSelected(t)}
                    />
                  ))}
                </AnimatePresence>
                {col.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-white/10 py-8 text-center text-xs text-ink-faint">
                    Sin tareas
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <TaskDialog
        task={selected}
        pending={saving}
        onClose={() => setSelected(null)}
        onChangeEstado={changeEstado}
      />
    </>
  );
}
