# 🚗 AgentBot Autos — Mission Control (CLAUDE.md raíz)

> Esta carpeta es el **"dios del proyecto"**: el cerebro de orquestación de AgentBot Autos.
> NO es el código de las apps — es el centro de mando que conecta todas las sesiones de
> Claude Code, agentes, memoria y documentación. Toda sesión nueva **arranca leyendo esto**.

---

## 0. Identidad del proyecto

**AgentBot Autos** es una solución todo-en-uno para agencias de autos (usados, 0km y motos):
**Web pública épica + Chatbot de WhatsApp + Software interno (CRM, dashboard contable, catálogo replicable, scoring por voz, variantes IA de fotos, métricas de todo).**

- **Dueños / Product owners:** Nacho (automatizador, prompting, n8n, vibe coding) + Sami / Lisandro.
  Ambos con 3+ años en agencias de autos (vendedor → gerente). **Know-how de venta real, fuerte.**
- **Tesis central del producto:** en cada interacción del proceso de venta hay un **GAP** (de
  tiempo, energía y calidad de recursos) que hoy nadie mide. AgentBot Autos **cierra y MIDE** ese
  gap en cada paso. Ese es el diferencial — no es "otro CRM".
- **Todo el desarrollo lo ejecuta Claude Code** (y agentes). Nacho dirige, no es quien resuelve
  bugs ni deuda técnica → **la calidad y el orden los garantiza este harness**.

## 1. Onboarding obligatorio de CADA sesión nueva (en este orden)

1. **Leé este `CLAUDE.md`** (estás acá ✅).
2. **Buscá en engram** el contexto del proyecto:
   `mem_search(query: "...", project: "agentbot-autos")` y `mem_context`.
3. **Leé el handoff más reciente** en `handoffs/` (el de fecha más nueva). Si no hay, es el arranque.
4. **Leé los docs fundacionales** que apliquen a tu tarea (índice en §5).
5. **Revisá** `tareas/BACKLOG.md` (qué hay que hacer) y `docs/decisiones/PENDIENTES.md`
   (qué falta confirmar con Nacho — NO asumas lo contrario a lo que diga ahí).
6. Si tu sesión tiene un **mega-prompt** asignado, está en `.claude/prompts/`.

> Si te perdés en cualquier momento: la fuente de verdad es `docs/`. La memoria viva es engram.
> El estado entre sesiones vive en `handoffs/`.

## 2. Reglas de oro (NO negociables)

1. **Infra primero, código después.** Antes de codear cualquier app con datos:
   **Supabase Auth + RLS habilitado + `agencia_id` (multi-tenant) en TODA tabla.** Esto es la
   lección #1 del CRM inmobiliario viejo (tenía la DB pública). Ver `docs/referencia/america-cardozo-review.md`.
2. **NO heredamos los errores del CRM inmobiliario.** Nace sano: tipos desde `supabase gen types`,
   componentes < 300 líneas (Container/Presentational), una sola lib de charts, migraciones
   versionadas (nada de "tablas fantasma"), testing en lo crítico.
3. **Web pública = SEO real.** Catálogo público en **Next.js (SSR/ISR)**, nunca SPA con HashRouter.
   Cada vehículo con su URL indexable + OG tags (preview en WhatsApp).
4. **Concepts > Code.** No se escribe una línea sin entender el porqué. Si una decisión es grande,
   se documenta como ADR en `docs/decisiones/` ANTES de implementarla.
5. **Todo lo importante se persiste.** Decisión, bug, descubrimiento, convención → engram +
   el doc que corresponda. Nada se pierde entre sesiones.
6. **Español rioplatense** (voseo) en comunicación y comentarios de cara a Nacho/Sami.

## 3. Stack y arquitectura objetivo (resumen — detalle en `docs/02-arquitectura.md`)

Monorepo, 4 piezas sobre **una sola Supabase**:

| Pieza | Tecnología |
|---|---|
| Web pública (catálogo SEO) | **Next.js 15 App Router** (SSR/ISR) + Tailwind + shadcn/ui + R3F/drei + GSAP + Framer Motion + Lenis |
| Software interno (CRM/dashboard) | Next.js (mismo repo) + TanStack Query + Supabase Realtime + Zustand (UI) |
| Bot WhatsApp | n8n + Evolution API v2 + Whisper (scoring por voz) + OpenRouter + Chatwoot (vendedores) |
| Backend | **Supabase**: Postgres multi-tenant + RLS + Auth (roles) + Storage + Edge Functions + Realtime |

Tipos: `supabase gen types`. Tooling: Turborepo (cuando haga falta) + Vitest + Playwright.

## 4. Protocolos de persistencia (cuándo y dónde escribir)

| Qué pasó | Dónde se registra |
|---|---|
| Decisión de arquitectura/diseño | `docs/decisiones/ADR-XXX-*.md` + engram (`mem_save` type=decision) |
| Decisión que falta confirmar con Nacho | `docs/decisiones/PENDIENTES.md` |
| Bug encontrado/arreglado | `errores-y-fixes/LOG.md` + engram (type=bugfix, con root cause) |
| Deuda técnica o de razonamiento | `deuda-tecnica/REGISTRO.md` |
| Explicación de cómo funciona algo | `walkthroughs/` |
| Estado al cerrar sesión (lo CRÍTICO) | `handoffs/HANDOFF-YYYY-MM-DD-<tema>.md` + engram (`mem_session_summary`) |
| Avance de tareas | `tareas/BACKLOG.md` (marcar estado) |

**engram:** project SIEMPRE `agentbot-autos`. Guardá proactivamente (no esperes que te pidan).

**Cierre de sesión (obligatorio):** antes de decir "listo": (1) actualizá el BACKLOG, (2) escribí
un HANDOFF nuevo, (3) `mem_session_summary`. Si no, la próxima sesión arranca a ciegas.

## 5. Índice del ecosistema

```
AGENBOT CAR V1/
├── CLAUDE.md                       ← este archivo (contrato maestro)
├── AGENTS.md                       ← reglas para IDEs/agentes externos (Codex/Cursor/Hermes)
├── README.md                       ← qué es esta carpeta y cómo usarla
├── .claude/
│   └── prompts/                    ← MEGA-PROMPTS de arranque de cada sesión
│       ├── TAREA-1-pm-app.md
│       └── TAREA-2-caballito-troya.md
├── docs/
│   ├── 00-vision-y-producto.md     ← qué es, para quién, propuesta de valor
│   ├── 01-fases-y-alcance.md       ← enganche + 3 fases, feature por feature
│   ├── 02-arquitectura.md          ← stack, las 4 piezas, por qué
│   ├── 03-objetivos-y-kpis.md      ← objetivos + KPIs (la tesis del GAP medida)
│   ├── 04-roadmap-timelapse.md     ← timelapse calendarizado trackeable
│   ├── 05-modelo-de-datos.md       ← schema autos (multi-tenant) propuesto
│   ├── decisiones/                 ← ADRs + PENDIENTES.md
│   └── referencia/
│       ├── america-cardozo-review.md      ← biblia del CRM viejo (qué reusar / qué no)
│       └── referencias-webs-epicas.md     ← semilla de webs de agencias top
├── tareas/BACKLOG.md               ← tareas humanas + de agentes
├── handoffs/                       ← estado entre sesiones (lo más nuevo manda)
├── errores-y-fixes/LOG.md          ← tracking de errores y fixes
├── deuda-tecnica/REGISTRO.md       ← deuda técnica y de razonamiento
└── walkthroughs/                   ← explicaciones de cómo funciona cada cosa
```

## 6. Gotchas conocidos

- ⚠️ **Modelos OpenRouter en agentes:** el alias `sonnet` rotea a `minimax/minimax-m2.7` que está
  **roto** (sin acceso). En Workflows/sub-agentes: **omití `model`** (hereda el del main loop) o usá
  `opus`. NO uses `model:'sonnet'` o los agentes mueren. (Ver engram: config-workflow-models.)
- ⚠️ Hay **3 copias** del CRM inmobiliario en el Desktop y difieren. Versión canónica = **PENDIENTE**
  (ver `docs/decisiones/PENDIENTES.md`). Para forkear, primero confirmar con Nacho.

## 7. Las dos sesiones en marcha

| Sesión | Mega-prompt | Construye |
|---|---|---|
| **Tarea 1** | `.claude/prompts/TAREA-1-pm-app.md` | App interna de Project Management de todo el proyecto |
| **Tarea 2** | `.claude/prompts/TAREA-2-caballito-troya.md` | El "Caballito de Troya": web pública épica + catálogo + bot→WhatsApp |

---
*Mantené este archivo vivo. Si cambia el stack, una regla de oro o el índice, actualizalo acá y en engram.*
