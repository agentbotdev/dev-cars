# AGENTS.md — Reglas para agentes / IDEs externos

> Para cualquier agente o IDE que trabaje en este proyecto (Claude Code, Codex, Cursor, o Claude/Codex
> lanzados por Hermes en el VPS). Complementa `CLAUDE.md` (leelo primero).

## Lo mínimo que tenés que hacer al entrar
1. Leé `CLAUDE.md` (raíz) — reglas de oro y onboarding.
2. Buscá en engram: `project: "agentbot-autos"`.
3. Leé el handoff más nuevo en `handoffs/`.
4. Mirá `tareas/BACKLOG.md` y `docs/decisiones/PENDIENTES.md`.

## Reglas de código (cuando codees)
- Stack y arquitectura: `docs/02-arquitectura.md`. No te desvíes sin un ADR.
- **Infra primero:** Supabase Auth + RLS + `agencia_id` (multi-tenant) antes de cualquier tabla.
- Tipos desde `supabase gen types`. Nada de traducir columnas a mano.
- Componentes < 300 líneas. Container/Presentational. Una sola lib de charts (recharts).
- Migraciones versionadas: ninguna tabla usada por código que no exista en una migración.
- Secrets solo en server/Edge Functions. Nunca en el cliente.
- Tests en lo crítico (mappers, cotizador, scoring, RLS).
- El código de las apps vive en subcarpetas de este monorepo (`apps/`, `packages/`).

## Reglas de colaboración (multi-sesión)
- **Antes de cerrar:** actualizá `BACKLOG.md`, escribí un handoff (`handoffs/HANDOFF-YYYY-MM-DD-<tema>.md`),
  `mem_save` + `mem_session_summary`.
- Decisión de arquitectura → ADR en `docs/decisiones/`.
- Bug → `errores-y-fixes/LOG.md` (con root cause). Deuda → `deuda-tecnica/REGISTRO.md`.
- Si tocás algo que otra sesión podría estar tocando, dejalo claro en el handoff (scope de archivos).

## Gotchas
- Workflows/sub-agentes: **no uses `model:'sonnet'`** (rotea a `minimax/minimax-m2.7`, roto). Omití
  `model` (hereda el del main loop) o usá `opus`.
- 3 copias del CRM viejo en el Desktop, difieren. Versión canónica = PENDIENTE (P-F).

## Idioma
Español rioplatense (voseo) para comunicación y docs de cara a Nacho/Sami.
