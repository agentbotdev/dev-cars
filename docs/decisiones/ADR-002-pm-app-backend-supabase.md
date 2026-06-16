# ADR-002 — Backend de la PM App en Supabase (tablas pma_, service-role-only)

- **Fecha:** 2026-06-16
- **Estado:** aceptada
- **Decidido por:** Nacho (entregó credenciales + eligió service role) + sesión PM App

## Contexto
La PM App necesita backend. Se usa el **mismo proyecto Supabase de AgentBot Cars**
(`wpbhctvpwemdmnneyfvu`), que ya tiene tablas de la web pública (`agencias`, `vehiculos`,
`leads`, `cotizaciones`, `favoritos`, `profiles`) con datos reales de clientes. Hay que agregar
las tablas de la PM App **sin pisar ni poner en riesgo** las existentes.

## Opciones consideradas
1. **Proyecto Supabase separado** — aislamiento total, pero más infra/costo y Nacho quiere uno solo.
2. **Mismas tablas, multi-tenant con agencia_id** — la PM App es interna del equipo, no multi-tenant; meter agencia_id sería forzado.
3. **Tablas con prefijo `pma_`, sin agencia_id, acceso server-side con service_role** — aislamiento por nombre + RLS, sin tocar lo existente.

## Decisión
**Opción 3.**
- **Prefijo `pma_`** (PM App) para todas las tablas: `pma_tasks`, `pma_task_comments`,
  `pma_activity`, `pma_notes`, `pma_snapshots`. Aisladas por nombre de las de AgentBot Cars.
- **Sin `agencia_id`** — la PM App es interna (un solo "tenant": el equipo).
- **RLS habilitado en todas, SIN policies permisivas** → anon/authenticated NO acceden. Solo el
  `service_role` (que bypassa RLS) accede, **siempre desde el server** de Next (Repository Pattern).
  El cliente nunca toca Supabase directo. Máxima seguridad en un proyecto compartido.
- **Adaptador `SupabaseTasksRepository`** (server-only) detrás de la interfaz `TasksRepository`.
  Factory con **feature-flag**: con env vars de Supabase → Supabase; sin ellas → markdown (default MVP).
- **Mirror al markdown**: al cambiar un estado, el adaptador escribe en Supabase Y espeja al
  `BACKLOG.md` (mantiene el `.md` legible/versionable; el sync bidireccional sigue vivo).
- **Función `pma_set_updated_at`** con `search_path` fijo (sin warnings de seguridad).

## Consecuencias
- **Positivas:** backend listo y Realtime-ready; cero superficie de riesgo nueva (service-role-only);
  no toca datos de clientes; migración de markdown→Supabase = poner el `.env.local` (el factory hace
  el resto, con lazy-seed desde el backlog).
- **Negativas / costos:** la PM App comparte cuota/proyecto con AgentBot Cars; el service_role key es
  sensible (va solo en `.env.local` gitignored, nunca en cliente ni commiteado).
- **A partir de ahora:** crear `apps/pm/.env.local` con `NEXT_PUBLIC_SUPABASE_URL` +
  `SUPABASE_SERVICE_ROLE_KEY` para activar Supabase. (Realtime en vivo: suscribir a `pma_tasks` — futuro.)

## Tablas creadas
- `pma_tasks` (id text PK, titulo, carril, epica, prioridad, estado, dependencias[], notas, orden, timestamps)
- `pma_task_comments` (uuid, task_id→pma_tasks, autor, contenido, created_at)
- `pma_activity` (uuid, task_id, tipo, detalle jsonb, actor, created_at)
- `pma_notes` (uuid, titulo, contenido, pinned, timestamps)
- `pma_snapshots` (uuid, fecha, avance, total/hechas/en_curso/bloqueadas/pendientes, payload jsonb)

## Links
- engram: `architecture/pm-app-backend`
- Migraciones: `pma_pm_app_init`, `pma_fix_function_search_path`
- Relacionado: ADR-001 (Repository Pattern) · proyecto `wpbhctvpwemdmnneyfvu`
