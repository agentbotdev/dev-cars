# HANDOFF — 2026-06-16 — PM App (Tarea 1)

> El handoff es el "estado de entrega" entre sesiones. La próxima sesión lee el más nuevo y sabe
> exactamente dónde retomar.

## En una línea
Se construyó la **PM App** (mission control visual) en `apps/pm/`: Next.js 16 + Tailwind v4 + Motion,
estética glassmorphic iOS, 6 vistas que reflejan los `.md` del proyecto + sync bidireccional al `BACKLOG.md`.

## Qué se hizo
- **Scaffold** Next.js 16.2.9 (App Router, TS, Tailwind v4) en `apps/pm/` (autocontenida, sin git, npm).
  Deps: `motion`, `@radix-ui/react-dialog`, `lucide-react`, `clsx`, `tailwind-merge`, `server-only`, `vitest`.
- **Design system glassmorphic iOS** (`globals.css` + `components/glass/`): tokens Apple dark, fuente
  Geist + SF system stack, `GlassCard` con tilt 3D + spotlight (Motion), `AuroraBackground`, `AppShell`
  con sidebar + nav con indicador deslizante (`layoutId`).
- **Data layer** (`src/lib/data/`): tipos, **Repository Pattern** (interfaz + adaptador markdown + factory),
  parsers de los `.md` (backlog, roadmap, objetivos, fases, pendientes, bitácora), reader de engram
  (`node:sqlite` readOnly), aggregator del dashboard. Resolución de raíz robusta (`findRoot`).
- **6 vistas:** Overview (avance global + fases + hitos + salud), Tareas (Kanban 2 carriles + dialog +
  cambio de estado optimista), Roadmap (hitos H0–H7 + sprints + marcador "Ahora"), Objetivos (KPIs),
  Bitácora (timeline filtrable), Memoria (observaciones de engram).
- **Sync bidireccional:** `app/api/tareas/route.ts` (PATCH) + serializer quirúrgico que reescribe solo la
  celda de estado en `BACKLOG.md`. **11 tests Vitest** del parser/serializer (verde).

## Estado actual
- ✅ Hecho: las 6 vistas compilan (200) y cargan data real; bidireccional verificado (A-40 → 🟦/✅ en el
  `.md`, resto intacto); 11 tests pasan; estética glass confirmada por screenshot. **A-40 = ✅ en el BACKLOG.**
- 🟦 En curso: —
- ⬜ Pendiente / próximo: ver "Próximos pasos".
- ⛔ Bloqueado por: nada (la PM App es interna; no depende de Supabase para el MVP).

## Decisiones tomadas
- **Arquitectura de datos** → ADR-001: Repository Pattern; hoy adaptador markdown bidireccional, mañana
  Supabase Realtime (swap en el factory, UI intacta). Confirmado por Nacho.
- **Next 16 (no 15):** create-next-app@latest trae Next 16; se adoptó. Cache Components OFF → `force-dynamic`.
- **Sin shadcn CLI:** componentes glass propios para control total del estilo iOS.
- **Estética:** glassmorphic iOS (dark, translúcido, cards 3D, Motion) — pedido de Nacho "al 20000%".

## Cómo retomar / cómo levantar lo que hice
- Levantar: `cd "apps/pm" && npm run dev` (o preview con `.claude/launch.json` config "pm", :3000).
- Tests: `cd "apps/pm" && npm test` (Vitest, 11 tests).
- La app resuelve sola la raíz del mission control (no necesita `.env`). Override opcional:
  `MISSION_CONTROL_ROOT`, `ENGRAM_DB_PATH`, `ENGRAM_PROJECT`.
- Estructura: vistas en `src/app/<vista>/page.tsx`, lógica en `src/lib/data/`, UI en `src/components/`.

## Próximos pasos sugeridos
1. **Migrar a Supabase Realtime** cuando exista H-03: implementar `SupabaseTasksRepository` y cablearlo
   en `lib/data/index.ts` (la UI no cambia).
2. **Metadata mutable** que el `.md` no captura (comentarios por tarea, orden del Kanban) → `.pm-data/` JSON
   o la DB. Hoy no está.
3. **Drag & drop** en el Kanban (hoy el cambio de estado es por dialog).
4. Deploy interno (Vercel) con auth cuando se quiera fuera de localhost.

## Notas / riesgos / deuda
- **Screenshot del preview MCP** se cuelga tras varios evals/reloads (limitación del tool con este
  renderer + backdrop-filter, NO de la app). Verificación hecha por DOM + screenshot inicial del Overview.
- **Heurística de estado de hitos** (Roadmap) es aproximada: deriva del avance de los sprints que mencionan
  el hito; H0 puede mostrarse "en curso" aunque esté hecho. Mejora futura: mapear hito→tarea explícito.
- **Épica de tareas humanas** se muestra como "HUMANAS (Nacho / Sami)" (cosmético). Mejorable.
- Gotcha modelos: en sub-agentes/Workflows NO usar `model:'sonnet'` ni el default (rotean a modelos rotos);
  usar `opus`. (Confirmado de nuevo esta sesión con el Explore agent.)
