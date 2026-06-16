# 🚗 AgentBot Autos — Centro de Mando

Esta carpeta NO contiene el código de las apps. Es el **mission control** del proyecto:
documentación, decisiones, tareas, memoria y los prompts de arranque de cada sesión de trabajo.

## ¿Cómo se usa?

1. **Cada sesión de Claude Code empieza leyendo [`CLAUDE.md`](CLAUDE.md).** Ahí está el onboarding.
2. Las **misiones** (lo que hay que construir) viven como mega-prompts en [`.claude/prompts/`](.claude/prompts/).
   Para arrancar una misión: abrí una sesión nueva de Claude Code en esta carpeta y pegale el contenido
   del prompt correspondiente (o decile "leé y ejecutá `.claude/prompts/TAREA-X-...md`").
3. La **fuente de verdad** del proyecto está en [`docs/`](docs/).
4. El **estado entre sesiones** vive en [`handoffs/`](handoffs/) + engram (project `agentbot-autos`).

## Mapa rápido

| Querés... | Andá a... |
|---|---|
| Entender qué es el producto | [`docs/00-vision-y-producto.md`](docs/00-vision-y-producto.md) |
| Ver fases y precios | [`docs/01-fases-y-alcance.md`](docs/01-fases-y-alcance.md) |
| Entender el stack | [`docs/02-arquitectura.md`](docs/02-arquitectura.md) |
| Ver objetivos y KPIs | [`docs/03-objetivos-y-kpis.md`](docs/03-objetivos-y-kpis.md) |
| Ver el cronograma | [`docs/04-roadmap-timelapse.md`](docs/04-roadmap-timelapse.md) |
| Ver qué falta decidir | [`docs/decisiones/PENDIENTES.md`](docs/decisiones/PENDIENTES.md) |
| Ver la lista de tareas | [`tareas/BACKLOG.md`](tareas/BACKLOG.md) |
| Arrancar la PM App | [`.claude/prompts/TAREA-1-pm-app.md`](.claude/prompts/TAREA-1-pm-app.md) |
| Arrancar la web (Caballito de Troya) | [`.claude/prompts/TAREA-2-caballito-troya.md`](.claude/prompts/TAREA-2-caballito-troya.md) |

## Las apps (se construyen en sesiones aparte)

Cuando las misiones avancen, el código vivirá en subcarpetas de este monorepo (ej. `apps/web`,
`apps/crm`, `apps/pm`, `packages/`). Esta raíz queda siempre como el cerebro que las coordina.
