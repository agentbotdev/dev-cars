# Registro de Deuda Técnica (y de razonamiento)

> Acá anotamos la deuda: cosas que sabemos que habría que mejorar pero quedaron para después, decisiones
> postergadas, atajos tomados. Para que NO se conviertan en sorpresas. Lo nuevo arriba.

## Deuda HEREDADA del CRM viejo — NO repetir en AgentBot Autos
(Esto NO es deuda nuestra todavía: es el aprendizaje de qué evitar. Detalle en `docs/referencia/america-cardozo-review.md` §6.)

| # | Error del CRM viejo | Cómo lo evitamos acá |
|---|---|---|
| 1 | RLS desactivado + sin auth (DB pública) | Auth + RLS + multi-tenant desde el día 1 |
| 2 | HashRouter → cero SEO | Next.js SSR/ISR + OG tags |
| 3 | ~9 tablas fantasma (código usa tablas que el schema no crea) | Migraciones versionadas; CI que detecte drift |
| 4 | `tasksService` MOCK en prod | Tabla `tareas` real desde el inicio |
| 5 | Drift `types.ts ↔ schema.sql` (mapeo manual) | `supabase gen types` |
| 6 | God-components (30-55KB) | Componentes < 300 líneas |
| 7 | Dos libs de charts (recharts + reaviz) | Solo recharts |
| 8 | Cero testing | Vitest en lo crítico |
| 9 | Mono-tenant | `agencia_id` + RLS por tenant |

## Deuda / atajos PROPIOS (se llena a medida que avanzamos)
| Fecha | Atajo / deuda | Por qué se tomó | Cuándo se paga |
|---|---|---|---|
| 2026-06-16 | Hooks automáticos de handoff/decisiones no instalados | Requieren tocar settings.json; mejor con OK de Nacho | Cuando Nacho confirme |
| 2026-06-16 | Modelo de datos (doc 05) es v0 sin validar contra uso real | Sirve de base para la 1ª migración | Sprint 0 (infra) |
