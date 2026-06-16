# HANDOFF — 2026-06-16 — Mission Control montado

## En una línea
Se montó el ecosistema completo del proyecto (el "dios del proyecto") + los dos mega-prompts de arranque
(PM App y Caballito de Troya), tras revisar a fondo el CRM inmobiliario de referencia.

## Qué se hizo
- **Review exhaustivo del CRM viejo** (workflow 5 lectores + arquitecto) → `docs/referencia/america-cardozo-review.md`.
- **Estructura del mission control** creada en `AGENBOT CAR V1/`:
  - `CLAUDE.md` (contrato maestro + onboarding), `AGENTS.md`, `README.md`.
  - `docs/00..05` (visión, fases, arquitectura, objetivos/KPIs, roadmap/timelapse, modelo de datos).
  - `docs/decisiones/` (PENDIENTES.md con P-A..P-F + T-1..T-6, README, ADR template).
  - `docs/referencia/` (review del CRM + lista semilla de webs épicas).
  - `tareas/BACKLOG.md` (tareas humanas H-01..H-12 + agentes A-xx).
  - `handoffs/`, `errores-y-fixes/LOG.md`, `deuda-tecnica/REGISTRO.md`, `walkthroughs/`.
  - `.claude/prompts/TAREA-1-pm-app.md` y `.claude/prompts/TAREA-2-caballito-troya.md`.

## Estado actual
- ✅ Hecho: harness completo + docs fundacionales + 2 mega-prompts + review de referencia.
- ⬜ Próximo: que Nacho lance las dos sesiones nuevas con los prompts; confirmar PENDIENTES P-A..P-F.
- ⛔ Bloqueado: arranque de infra real depende de `H-03` (Nacho crea proyecto Supabase) y de confirmar P-C (WhatsApp).

## Decisiones tomadas (defaults, a confirmar — ver PENDIENTES)
- Web pública en **Next.js SSR** (no SPA) — validado por el pedido de web épica/SEO/3D.
- **Multi-tenant + Auth + RLS desde día 1** (corrige el pecado del CRM viejo: DB pública).
- Monorepo en esta carpeta; apps en `apps/`.
- Stack 3D: R3F + drei + GSAP + Framer Motion + Lenis.

## Cómo retomar
- Para la **PM App**: nueva sesión en esta carpeta → ejecutar `.claude/prompts/TAREA-1-pm-app.md`.
- Para el **Caballito**: nueva sesión → ejecutar `.claude/prompts/TAREA-2-caballito-troya.md`.
- Toda sesión arranca leyendo `CLAUDE.md`.

## Próximos pasos sugeridos
1. Nacho confirma PENDIENTES (sobre todo P-A piloto, P-C WhatsApp, P-F versión CRM).
2. Nacho crea el proyecto Supabase (H-03).
3. Lanzar Tarea 2 (Caballito) — es el entregable demostrable más rápido.
4. En paralelo, lanzar Tarea 1 (PM App) para trackear todo.

## Notas / riesgos
- Gotcha modelos: en agentes/workflows no usar `model:'sonnet'` (minimax roto). Ver `errores-y-fixes/LOG.md`.
- Hooks automáticos de handoff/decisiones: **propuestos pero NO instalados** (requieren tocar settings.json).
  Ofrecido a Nacho como paso siguiente.
