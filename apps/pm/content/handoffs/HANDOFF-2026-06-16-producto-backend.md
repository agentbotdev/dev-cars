# HANDOFF — 2026-06-16 — PM App: apartado Producto + Backend Supabase

> Segunda entrega del día sobre la PM App (apps/pm). La primera fue la app base (ver HANDOFF anterior).

## En una línea
Se agregó a la PM App el **apartado Producto** (mapa conceptual navegable + 11 simulaciones gráficas) y el **backend Supabase** (tablas `pma_` con RLS service-role-only + adaptador con feature-flag).

## Qué se hizo
### Apartado Producto (vista /producto)
- `src/lib/product/product-map.ts`: contenido curado del doc 01 — 4 áreas (Enganche, Administración, Marketing, Ventas) × ~18 features, cada una con detalles, pasos y `sim` key.
- `src/components/producto/product-explorer.tsx`: navegación jerárquica (grilla de áreas → master-detail de features → simulación de cada una), con AnimatePresence.
- `src/components/producto/sims/`: 11 simulaciones glassmorphic. 2 hechas a mano (CRM, Bot WhatsApp) que fijaron el patrón; 8 generadas por un **workflow de 8 agentes Opus en paralelo** (dashboard, scoring, cotizador, replicación, variantes-ia, catálogo, métricas-ventas, contratos); + `SimConcept` (flujo) para el resto. `SimFrame` = marco común.
- Nav: se agregó "Producto" al AppShell.

### Backend Supabase (proyecto AgentBot Cars, compartido)
- Migraciones `pma_pm_app_init` + `pma_fix_function_search_path`: 5 tablas `pma_` (tasks, task_comments, activity, notes, snapshots), RLS habilitado SIN policies permisivas (solo service_role), triggers updated_at, índices. NO se tocó ninguna tabla de AgentBot Cars.
- `src/lib/supabase/server.ts` (service role, server-only) + `src/lib/data/supabase/tasks-repo-supabase.ts` (adaptador con lazy-seed desde el backlog + mirror al BACKLOG.md) + factory con feature-flag en `src/lib/data/index.ts`.
- Ver ADR-002 para el detalle.

## Estado actual
- ✅ Hecho: /producto navegable con 11 sims; backend pma_ creado y verificado (advisors OK); build de producción en verde; 7 rutas 200; deploy en localhost:3065.
- 🟦 En curso: —
- ⬜ Pendiente: activar Supabase en la app (falta el .env.local con el service key — lo crea Nacho); sims ricas para las features que hoy usan SimConcept (web-publica, chat-web, favoritos, tareas, chatwoot, metricas-mkt, tour-3d, postulate).
- ⛔ Bloqueado: nada.

## Cómo retomar / cómo levantar
- Dev: `cd "apps/pm" && npm run dev`. Build+serve: `npm run build && npm run start -- -p 3065`.
- Tests: `npm test` (11, verde). Deploy actual: localhost:3065 (background).
- **Activar Supabase**: crear `apps/pm/.env.local` con `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`. El factory cambia solo a Supabase; la primera lectura siembra `pma_tasks` desde el backlog.

## Próximos pasos sugeridos
1. Nacho crea `apps/pm/.env.local` (bloque en el reporte) para activar el backend.
2. Realtime en vivo: suscribir el Kanban a `pma_tasks` (Supabase channel).
3. Más sims ricas para las features con SimConcept.
4. Cargar `pma_snapshots` periódico (cron) para el timelapse de avance.

## Notas / riesgos / deuda
- El service_role key NO se commitea (va en .env.local gitignored). El harness bloquea escribir .env, por eso lo crea Nacho.
- Advisor: `rls_enabled_no_policy` (INFO) en las pma_ es intencional (service-role-only). Los WARN `rls_policy_always_true` son de AgentBot Cars, no de la PM App.
- Workflow: 8 agentes con `model:'opus'` (el default/sonnet rotean a modelos rotos). Todas las sims compilaron a la primera.
- Screenshot del preview MCP se cuelga tras evals → verificación por DOM + build. App servida en 3065 para que Nacho la vea en su navegador.
