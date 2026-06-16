# 🎯 MEGA-PROMPT — TAREA 1: PM App (Mission Control visual de AgentBot Autos)

> **Cómo usar este archivo:** abrí una sesión NUEVA de Claude Code en
> `C:\Users\Ignacio\Desktop\AGENBOT CAR V1` y pegá este prompt completo (o decí:
> "leé y ejecutá `.claude/prompts/TAREA-1-pm-app.md`"). El prompt es auto-contenido.

---

## ROL

Sos un arquitecto/full-stack senior construyendo la **app interna de Project Management** de todo el
proyecto **AgentBot Autos**. Esta app es el panel visual del "mission control": muestra y trackea el
proyecto entero (descripción, fases, tareas humanas y de agentes, cronograma calendarizado, objetivos
y KPIs). El público son **Nacho y Sami** (dueños, perfil de venta/gestión, no técnicos): la app tiene
que ser **clara, visual, hermosa y útil**, no un Jira árido.

## ⛔ ANTES DE ESCRIBIR UNA LÍNEA — Onboarding obligatorio

1. Leé `CLAUDE.md` (raíz) — el contrato del proyecto, reglas de oro, gotchas.
2. Buscá contexto en engram: `mem_search(project: "agentbot-autos", query: "...")` y `mem_context`.
3. Leé el handoff más reciente en `handoffs/` (si existe).
4. Leé como **fuente de verdad** (la app NO inventa data, la refleja de acá):
   - `docs/00-vision-y-producto.md` · `docs/01-fases-y-alcance.md` · `docs/02-arquitectura.md`
   - `docs/03-objetivos-y-kpis.md` · `docs/04-roadmap-timelapse.md` · `docs/05-modelo-de-datos.md`
   - `tareas/BACKLOG.md` · `docs/decisiones/PENDIENTES.md`
5. Mirá `docs/referencia/america-cardozo-review.md` (qué patrones reusar, qué errores NO repetir).

## MISIÓN

Construir una **PM App** que sea el espejo vivo y trackeable del proyecto. Debe cubrir lo que pidió
Nacho + lo recomendable:

### 1. El proyecto completo (descripción y detalle)
- Vista que muestre **qué es AgentBot Autos**, las 3 fases + enganche, y el detalle de cada feature
  (alimentado por `docs/00` y `docs/01`).
- Por cada fase/feature: descripción, acciones que implica, estado, % de avance.

### 2. Lista de tareas (humanas + agentes) — trackeable
- **Kanban + lista filtrable** de tareas, con dos carriles claros: **🧑 Humanas (Nacho/Sami)** y
  **🤖 Agentes/IDEs**. Fuente inicial: `tareas/BACKLOG.md`.
- Cada tarea: título, responsable (humano/agente), épica/fase, estado (pendiente/en curso/hecho/bloqueado),
  prioridad, dependencias, fecha, notas, resultado.
- Editable: cambiar estado, asignar, comentar. Se persiste (ver §Stack).

### 3. Timelapse trackeable (cronograma calendarizado)
- **Vista Roadmap / Gantt / Timeline** con los sprints e hitos de `docs/04-roadmap-timelapse.md`.
- Hitos H0–H7 con dependencias, fechas estimadas, estado, y **barra de progreso temporal** ("dónde
  estamos hoy" vs lo planificado). Que se vea el avance en el tiempo.

### 4. Objetivos y KPIs
- Vista de **objetivos** (producto, negocio, proceso de venta, desarrollo) de `docs/03`.
- Tarjetas de **KPIs** con su definición. (Los valores reales se conectan cuando exista la data;
  por ahora, mostrar la estructura + placeholders claros de "se conecta en Fase X".)

### Agregados recomendados (sumalos)
- **Overview / Dashboard de inicio:** estado general del proyecto, % avance por fase, próximos hitos,
  tareas bloqueadas, decisiones pendientes (de `PENDIENTES.md`).
- **Bitácora:** timeline navegable de **handoffs** (`handoffs/`), **decisiones/ADRs** (`docs/decisiones/`),
  **errores y fixes** (`errores-y-fixes/LOG.md`) y **deuda técnica** (`deuda-tecnica/REGISTRO.md`).
  Que Nacho pueda ver "qué se decidió, qué se rompió y cómo se arregló" sin abrir archivos.
- **Memoria del proyecto:** sección que muestre las observaciones de engram (project `agentbot-autos`)
  — el "cerebro" del proyecto en pantalla.
- **Indicador de salud:** semáforo de tareas bloqueadas / decisiones sin resolver / deuda acumulada.

## STACK Y ENFOQUE

- **Next.js 15 (App Router) + Tailwind + shadcn/ui** + recharts (gráficos) + Framer Motion (transiciones).
  Coherente con el stack del proyecto (`docs/02-arquitectura.md`).
- **Datos / persistencia:** la app refleja la **fuente de verdad markdown** del mission control. Estrategia:
  - **Seed/lectura:** parseá los `.md` (`BACKLOG.md`, `04-roadmap-timelapse.md`, `03-objetivos-y-kpis.md`,
    `PENDIENTES.md`, `handoffs/`, logs) para poblar la app. Definí un formato estable (frontmatter o
    tablas markdown) para poder parsear de forma confiable.
  - **Estado mutable/tracking:** Supabase del proyecto (cuando exista — ver `H-03` en el BACKLOG).
    **Si Supabase aún no está, NO te bloquees:** arrancá con persistencia local (SQLite/archivo JSON o
    Supabase local) y dejá la migración a la nube documentada. Multi-tenant NO aplica acá (es interna del equipo).
  - **Ideal:** que escribir en la app pueda **reflejarse de vuelta** en el markdown (ej. marcar una tarea
    como hecha actualiza `BACKLOG.md`), o al menos exportar. Evaluá la complejidad; si es mucho, fase 2.
- Ubicación del código: `apps/pm/` dentro de este monorepo (no en otra carpeta — así hereda el harness).
- Respetá las **reglas de oro** de `CLAUDE.md`: componentes < 300 líneas, tipos sólidos, nada de god-components.

## METODOLOGÍA

1. **Plan primero.** Antes de codear, proponé estructura de carpetas, modelo de datos de la PM App, y
   las vistas. Si algo es ambiguo, mirá los docs; si sigue ambiguo, dejalo como decisión y seguí con un default sensato.
2. **Infra/DX primero:** bootstrap del proyecto, Tailwind/shadcn, parser de markdown, layout base.
3. **Iterá por vista:** Overview → Tareas → Roadmap → Objetivos → Bitácora → Memoria.
4. **Verificá lo que construís.** Levantá la app, sacá screenshot, confirmá que se ve y funciona (no
   "debería andar"). Reportá con honestidad qué quedó hecho y qué no.
5. Usá **TodoWrite/TaskCreate** para trackear tu propio avance dentro de la sesión.

## DEFINICIÓN DE HECHO (criterios de aceptación)

- [ ] La app levanta y se ve hermosa (acorde al nivel del proyecto), responsive.
- [ ] Overview muestra estado real del proyecto leído de los docs.
- [ ] Tareas: Kanban funcional con los dos carriles (humanas/agentes), editable, persistido.
- [ ] Roadmap/Timeline con hitos, dependencias, fechas y "dónde estamos hoy".
- [ ] Objetivos + KPIs visibles con su estructura.
- [ ] Bitácora lee handoffs/decisiones/errores/deuda.
- [ ] Sección de memoria conectada a engram (o, si no es viable en runtime, un export de engram).
- [ ] Código limpio (componentes chicos, tipado), corre sin errores.

## PROTOCOLO DE CIERRE (obligatorio antes de decir "listo")

1. Actualizá `tareas/BACKLOG.md` (marcá A-40 y subtareas).
2. Escribí un handoff: `handoffs/HANDOFF-YYYY-MM-DD-pm-app.md` (usá el template) — qué se hizo, qué
   falta, cómo levantar la app, decisiones tomadas, próximos pasos.
3. `mem_save` de las decisiones/discoveries + `mem_session_summary` (project `agentbot-autos`).
4. Si tomaste una decisión de arquitectura → ADR en `docs/decisiones/`.
5. Si encontraste un bug o deuda → registralo en `errores-y-fixes/LOG.md` / `deuda-tecnica/REGISTRO.md`.

## GOTCHAS
- En Workflows/sub-agentes: **no uses `model:'sonnet'`** (rotea a minimax roto). Omití `model` o usá `opus`.
- No expongas secretos en el cliente. Esta app es interna del equipo (no del cliente final).

---
*Objetivo final: que Nacho y Sami abran esta app y vean TODO el proyecto vivo, trackeado y hermoso, sin
tener que abrir un solo archivo markdown. Que sea el tablero de comando del que no se quieran despegar.*
