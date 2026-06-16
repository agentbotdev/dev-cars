# 🚀 MEGA-PROMPT — TAREA 3: Backend real + nivel ÉPICO (Caballito v2)

> Pegá este prompt (o decí "leé y ejecutá `.claude/prompts/TAREA-3-backend-y-epico.md`") en una sesión
> NUEVA de Claude Code en `C:\Users\Ignacio\Desktop\AGENBOT CAR V1`. Es auto-contenido.

## ⛔ ONBOARDING OBLIGATORIO (antes de tocar nada)
1. Leé `CLAUDE.md` (raíz) — reglas de oro, stack, gotchas.
2. engram (project `agentbot-autos`): `mem_search` + `mem_context`. Topics clave:
   - `caballito/rework-visual`, `caballito/gotchas-stack`, `caballito/estado-backend-repo`
   - `agentbot-autos/supabase-backend`, `agentbot-autos/credenciales`
3. Leé el handoff más nuevo en `handoffs/` (HANDOFF-2026-06-16-caballito.md).
4. El código vive en `apps/web/` (Next.js 16 + Tailwind v4 + shadcn base-nova + motion + lenis + zustand + R3F).

## 📦 ESTADO ACTUAL (lo que YA está hecho y verificado)
- **Web pública dark-first** funcionando: Home (hero dark cinematic + 3D R3F + glass), catálogo SSR + filtros,
  ficha (SEO/OG/schema), cotizador (unidad + global), favoritos→WhatsApp, postulate, sitemap/robots.
- **14 modelos reales AR** con precios en ARS (data/vehiculos.ts mock).
- **Backend Supabase: código LISTO y conectado** con fallback a mock (`lib/supabase/{client,server,queries}.ts`,
  `lib/imagin.ts`). Las pages ya consultan `@/lib/supabase/queries` (async). Migración + seed en `supabase/migrations/`.
- **Repo git** en la raíz (monorepo), remote `git@github.com:agentbotdev/agentbot-cars.git`, commit local, SIN push.
- **CarImages** verificado (key free, sin watermark, URLs firmadas).

## 🎯 QUÉ HAY QUE HACER (en orden)

### PASO 0 — Conectar el backend real (desbloquea todo)
1. **Crear `apps/web/.env.local`** (el harness bloquea que Claude lo cree → lo crea Nacho, o pedíselo).
   Los valores PÚBLICOS están en engram `agentbot-autos/credenciales`. Formato:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   NEXT_PUBLIC_CARIMAGES_KEY=...
   ```
2. **Crear las tablas + datos**: correr en el SQL Editor del dashboard de Supabase (en orden):
   `supabase/migrations/0001_init_catalogo.sql` y `supabase/migrations/0002_seed_demo.sql`.
   (Si el MCP `supabase-agentbot` quedó autenticado, usar `apply_migration`. Si no, dashboard.)
3. **Verificar**: levantar (`preview_start web`, puerto 3001) → el catálogo debe salir de la DB real
   (14 autos del seed). Console sin errores.

### PASO 1 — Fotos sin watermark (CarImages) ⭐
- imagin tiene watermark. CarImages NO, pero usa **URLs FIRMADAS** (`/api/v1/signed-url?api_key=...&make=&model=&year=`
  → devuelve `{url: ...&sig=...&expires=...}`). Params: make, model, year, format(png/webp), width. (Fuzzy match de make/model.)
- Integración: crear `lib/carimages.ts` (server) que pida la signed URL (cachear con React `cache()`); reemplazar
  `lib/imagin.ts` como fuente en `queries.ts`/mock. Agregar `cdn`/`carimagesapi.com` a `next.config` remotePatterns.
  Cuidar: las URLs expiran → usar en SSR con revalidate, o el loader JS de CarImages para client.
- ⚠️ Verificar si CarImages da multi-ángulo (no se vio param `angle`). Si es 1 foto/modelo → sirve para catálogo;
  para el 360 usar imagin (multi-ángulo) o las fotos reales de la agencia.

### PASO 2 — Recorrido 360 navegable (estilo Carvana) ⭐
- Visor que gira el auto con drag (mouse/touch) precargando frames multi-ángulo.
- Fuente de frames: imagin (angles 01-33 / 360 en rango 200+) o CarImages si soporta ángulos. Lazy-load + fallback a galería.
- Va en la ficha (`vehiculo/[slug]`) y opcional en el hero.

### PASO 3 — Chatbot web completo ⭐⭐ (lo que más falta)
- Asesor virtual con **proceso de venta**: indaga (qué busca, presupuesto, contado/financiado/permuta),
  recomienda autos del stock, UX/UI **dinámico, interactivo, estético, prolijo**.
- Al derivar: **transición casi fullscreen / pantalla grande** hacia un `wa.link` con TODA la info precargada
  (CTA muy interactivo). Ver `lib/whatsapp.ts` (ya genera wa.links contextuales).
- Decidir motor: flujo guiado (sin LLM) o LLM vía OpenRouter (Nacho usa OpenRouter). Mock-first posible.

### PASO 4 — Propagar el nivel épico + performance
- Llevar **ficha + secciones home (trust/process/cta) + header** al dark glass (verificar que el dark se vea bien
  en TODAS las rutas, no solo home/catálogo). Header glass sobre el hero.
- **Performance** (Nacho: "la veo lenta"): lazy-load del canvas 3D (R3F) con dynamic+Suspense, optimizar imágenes
  (priority solo en LCP, sizes correctos), revisar Lenis. Medir.

### PASO 5 — Correcciones finas de Nacho
- Revisar paleta (azul/electric), intensidad del dark, animaciones. Nacho irá pasando ajustes puntuales.

## ⚠️ GOTCHAS (no tropezar de nuevo)
- **Tailwind v4 `@utility` con gradientes/color-mix NO genera** → usar CSS plano (`.clase{}`).
- **shadcn base-nova = Base UI (no Radix)**: `render={}` no `asChild`; los `*Trigger` ya son `<button>`.
- **lucide sacó íconos de marca** (Facebook/Instagram) → SVG inline.
- **Next 16**: `params`/`searchParams` son `Promise` (await).
- **Lenis rompe el screenshot del preview** (rAF) → verificar con chrome-devtools (navigate localhost:3001 + take_screenshot).
- **Turbopack cachea errores** → reiniciar dev server tras un fix.
- Workflows/sub-agentes: NO `model:'sonnet'` (minimax roto) → omitir model o `opus`.

## 🔒 SEGURIDAD (innegociable)
- El **SERVICE ROLE key** y el **sbp_ token**: SOLO server env (Vercel secret) / password manager de Nacho.
  NUNCA en el repo, front, engram ni con prefijo NEXT_PUBLIC. (Recomendado: rotarlos, se pegaron en chat.)
- El harness bloquea escribir `.env*` → esos los crea Nacho.

## ✅ DEFINICIÓN DE HECHO (de esta tarea)
- [ ] Catálogo/ficha salen de la DB real (Supabase) con datos del seed.
- [ ] Fotos sin watermark (CarImages) en el catálogo.
- [ ] Recorrido 360 navegable en la ficha.
- [ ] Chatbot web con proceso de venta + transición épica a WhatsApp.
- [ ] Dark + glass consistente en TODAS las rutas + performance ok en mobile.

## CIERRE (obligatorio)
Actualizar `tareas/BACKLOG.md`, escribir handoff nuevo, `mem_save` + `mem_session_summary` (project `agentbot-autos`).
