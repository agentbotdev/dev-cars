# ADR-001 — Arquitectura de datos de la PM App (Repository Pattern + markdown bidireccional)

- **Fecha:** 2026-06-16
- **Estado:** aceptada
- **Decidido por:** Nacho (confirmó las 4 decisiones de arranque) + sesión PM App

## Contexto
La PM App (Tarea 1) es el espejo vivo del proyecto: refleja la fuente de verdad markdown
(`docs/`, `tareas/`, `handoffs/`...) y permite trackear/editar el estado de las tareas. Nacho pidió:
destino **Supabase Realtime**, pero el MVP de hoy **sin backend en la nube**; y **sync bidireccional**
con los `.md` (cambiar una tarea en el Kanban reescribe `BACKLOG.md`).

## Opciones consideradas
1. **Markdown como única fuente** (lee y escribe `.md`, sin DB) — simple y git-friendly, pero la
   serialización de tablas markdown es frágil y no escala a colaboración en vivo.
2. **DB como única fuente** (markdown solo seed inicial) — robusto, pero los `.md` dejarían de ser la
   verdad del estado y rompería el pedido de bidireccionalidad.
3. **Repository Pattern (puerto/adaptador)** — la UI depende de una interfaz; hoy el adaptador es local
   (markdown bidireccional), mañana se swappea a Supabase Realtime sin tocar UI.

## Decisión
**Opción 3 + bidireccional con escritura quirúrgica.**
- `TasksRepository` (interfaz) en `apps/pm/src/lib/data/repository.ts`. La UI nunca habla con una DB concreta.
- Adaptador actual `MarkdownTasksRepository`: lee `BACKLOG.md` (parser) y escribe de vuelta solo la celda
  de estado de la fila (`updateBacklogContent`, escritura **quirúrgica** que no regenera el archivo →
  no rompe el formato). El factory (`lib/data/index.ts`) decide el adaptador.
- El **contenido descriptivo** (visión/fases/objetivos/KPIs/roadmap/bitácora) se lee siempre fresco de los
  `.md` (read-only, páginas `force-dynamic`). Solo el estado de tareas es bidireccional.
- Resolución de raíz robusta (`findRoot()` busca `tareas/BACKLOG.md` hacia arriba) → la app corre sin `.env`.
- Memoria: se lee el SQLite de engram con `node:sqlite` nativo (Node 24), readOnly, cero dependencias.

## Consecuencias
- **Positivas:** MVP funciona YA sin esperar infra; migrar a Supabase Realtime = cambiar una línea en el
  factory; el `.md` sigue siendo fuente de verdad y legible por humanos/git; riesgo de romper formato
  mitigado con escritura quirúrgica + 11 tests Vitest (parser/serializer).
- **Negativas / costos:** el markdown bidireccional es inherentemente más frágil que una DB (mitigado, no
  eliminado); la metadata que el `.md` no captura (comentarios, orden) aún no está implementada.
- **A partir de ahora:** cuando exista el Supabase del proyecto (H-03), implementar
  `SupabaseTasksRepository` (Realtime) y cablearlo en el factory. La UI no cambia.

## Links
- PENDIENTE relacionado: (ninguno — la PM App es interna, multi-tenant no aplica)
- engram: `architecture/pm-app-mvp`
- Prompt: `.claude/prompts/TAREA-1-pm-app.md` · Handoff: `handoffs/HANDOFF-2026-06-16-pm-app.md`
