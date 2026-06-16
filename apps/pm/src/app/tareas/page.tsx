import { KanbanBoard } from "@/components/tareas/kanban-board";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { getTasksRepository } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function TareasPage() {
  const tasks = await getTasksRepository().getTasks();

  return (
    <div>
      <Reveal>
        <PageHeader
          eyebrow="Tablero"
          title="Tareas"
          subtitle="Kanban de tareas humanas y de agentes. Cambiá el estado de una tarea y se refleja directo en tareas/BACKLOG.md."
        />
      </Reveal>
      <Reveal delay={0.06}>
        <KanbanBoard initialTasks={tasks} />
      </Reveal>
    </div>
  );
}
