# Biblia de Referencia — Review CRM América Cardozo → AgentBot Autos

> Documento producido por workflow de revisión (5 lectores + arquitecto). Verificado contra código fuente real.
> Generado: sesión kickoff AgentBot Autos.

## ⚠️ Nota de versiones (verificado por Nacho/Claude)

Hay **múltiples copias** del CRM en el Desktop y **difieren**:

| Carpeta | `package.json name` | Deps distintivas |
|---|---|---|
| `America Crdozo CRM ZIP/` | `america-cardozo-crm` | zustand, vite-plugin-pwa, playwright, react-countup, recharts |
| `america-crm-f869076/` | `agentbot-crm-v2` | reaviz + recharts, **sin** zustand/pwa/playwright |
| `america-crm-ce5c978/` | (gemelo de f869076) | idem f869076 |

**PENDIENTE con Nacho:** definir cuál es la versión CANÓNICA antes de forkear. El review profundo se hizo sobre `f869076`.

---

## 1. Stack e infraestructura (versión f869076 = agentbot-crm-v2)

SPA pura client-side (no SSR).

| Capa | Tecnología real | Comentario |
|---|---|---|
| Bundler | Vite 6.2 | `manualChunks` (vendor-react/charts/animation) |
| UI | React 19.2 | Moderno |
| Lenguaje | TypeScript 5.8 | Tipado **flojo** (mucho `any`, drift con DB) |
| Routing | react-router-dom 7.1 con **`HashRouter`** | 🔴 URLs `/#/...` → **mata SEO y deep-linking** |
| Estilos | Tailwind 3.4 con tema custom (paleta `platinum`) | cva/clsx/tailwind-merge en deps pero **sin componentes shadcn reales** |
| Animaciones | framer-motion 11.18 | Lo mejor del proyecto |
| Charts | recharts 2.15 **+ reaviz 16** | ⚠️ DOS libs = ~200KB de más |
| Backend/DB | Supabase (Postgres), proyecto `kywossjvyttklegvqgtt` | — |
| Auth | **Ninguna** | 🔴 sin login, sin PrivateRoute |
| Estado global | **Ninguno** | Cada página fetchea sola; solo `ToastContext` + cache in-memory |
| IA | OpenAI GPT-3.5 vía Edge Function | `openai-chat` |
| Bot/métricas | MCP → n8n Chatwoot (`devn8n.agentbott.com`) | JSON-RPC (CSAT/SLA/agent perf) |
| Calendar | Google Calendar OAuth vía Edge Function | token exchange server-side (bien) |
| Storage | Supabase Storage bucket `crm-media` | — |
| Deploy | Vercel (SPA rewrite) | — |
| PWA | **No existe** (en f869076) | — |

Edge Functions reales: `openai-chat`, `google-calendar-auth`, `_shared/cors.ts` (secrets vía `Deno.env.get`).

## 2. Mapa de arquitectura

`index.tsx → App.tsx → <ToastProvider> → <HashRouter> → <AppLayout> (sidebar framer-motion) → rutas lazy + Suspense`.

```
Ruta (hash)   Página (lazy)         Datos (service → tabla)
/home       → Home.tsx             dashboardService → leads/propiedades/visitas
/properties → Properties.tsx 55KB  propertiesService → propiedades + fotos (cache 30s)
/leads      → Oportunidades.tsx    leadsService → leads (+ leads_history, messages)
/clients    → Clients.tsx          (sin service propio → reusa leads) ⚠️
/visits     → Visits.tsx           visitsService → visitas + googleCalendar
/tasks      → Tasks.tsx            tasksService → 🔴 MOCK en memoria
/reports    → Reports.tsx 34KB     dashboardService.getChartData
/control    → ControlCenter.tsx    mcpService → n8n Chatwoot
/settings   → Settings.tsx         googleCalendarService (OAuth)
/support    → Support.tsx          🔶 UI-only (tabla support_tickets no existe)
```

Capa de servicios (`services/`, Service Layer bien separado): `supabaseClient`, `propertiesService`, `leadsService`, `visitsService`, `dashboardService`, `developmentsService`, `storageService`, `tasksService` (🔴 MOCK), `openaiService`, `googleCalendarService`, `mcpService`.

**Patrón de datos:** cada service fetchea → mapea columnas DB↔TS a mano → cache `let` con TTL 30s → invalida manual. **Sin React Query, sin realtime, sin estado global.**

## 3. Modelo de dominio y DB

Solo **4 tablas reales** en `supabase/schema.sql`: `propiedades` (PK `id TEXT`, ~60+ campos, atado a `tokko_id`), `fotos` (PK UUID), `leads` (PK UUID, con temperatura/etapa/score IA/insights), `visitas` (PK UUID, máquina de estados agendada→realizada).

🔴 **Tablas FANTASMA** (el código las usa, el schema NO las crea, fallan devolviendo `[]` sin error): `profiles`, `emprendimientos`, `google_tokens`, `leads_history`, `messages`, `support_tickets`, `agent_performance`, `notifications`, `portal_publications`.

🔴 **RLS COMENTADO (desactivado)** + sin auth → con la anon key pública cualquiera lee/escribe TODO. Roles (`admin/vendedor/readonly`) definidos en TS pero **no aplicados**.

## 4. QUÉ REUSAR TAL CUAL para AgentBot Autos

1. Patrón Service Layer (`fetchX/saveX/deleteX` + mapeo + cache).
2. Edge Functions de secrets (`openai-chat`, `google-calendar-auth`, cors).
3. `storageService` (cambiar bucket `crm-media`→`autos-media`).
4. `AppLayout.tsx` (sidebar framer-motion premium — solo cambian navItems).
5. `ToastContext.tsx`.
6. `OptimizedImage.tsx` (clave para catálogo con muchas fotos).
7. **Pipeline de leads completo** (modelo Lead agnóstico al rubro → reuso ~1:1).
8. Modelo Visit (propiedad → test drive / visita agencia).
9. `dashboardService` (métricas multi-vendedor agnósticas).
10. `mcpService` (JSON-RPC a n8n para Chatwoot — exactamente lo que necesita el bot WA).
11. `vite.config.ts` + estructura `pages/components/services`.
12. `tailwind.config.js` (design system base).

## 5. QUÉ ADAPTAR (propiedad → vehículo)

Entidad central `propiedades → vehiculos`:
- `tipo` casa/depto → sedan/hatch/suv/pickup/coupe/utilitario/moto
- físicas (ambientes/dormitorios) → `marca/modelo/version/año`
- superficies → `kilometraje/cilindrada/potencia_hp`
- amenities booleanos → **equipamiento** (aire, caja manual/auto, traccion, abs, airbags, cuero, techo, camara, sensores, bt, gps) — misma estructura de columnas
- servicios (agua/gas) → **eliminar**
- NUEVO: `combustible` (nafta/diesel/gnc/hibrido/electrico), `patente`, `vin/chasis`, `motor_nro`
- legal: escritura/apto_credito → `titulo_al_dia/verificacion_policial/deuda_patentes/apto_credito`
- `publicada_mercadolibre/zonaprop/...` → `publicado_mercadolibre/autocosmos/deautos/marketplace/web` (catálogo replicable, misma estructura)
- NUEVO: `variantes_ia_fotos JSONB`

Lead reuso ~90% (solo cambian preferencias de búsqueda: `marca_buscada[]/modelo_buscado[]/combustible`, `compra_contado/financiado/permuta`). NUEVO en lead: `scoring_por_voz` (score + audio_url + transcripcion).

Servicios: `propertiesService→vehiclesService`, `developmentsService→sucursalesService` (o eliminar), `tasksService` → **reescribir contra Supabase** (hoy MOCK), `searchPropertiesByChatbot→searchVehiclesByChatbot`.

## 6. DEUDA TÉCNICA / lo que hubiéramos planteado distinto desde el inicio

1. 🔴 **HashRouter en SPA Vite** → cero SEO, sin OG tags para WhatsApp. → catálogo público en **Next.js SSR/ISR**.
2. 🔴 **Drift `types.ts` ↔ `schema.sql`** (traducción manual por service). → **`supabase gen types`**, una sola fuente de verdad.
3. 🔴 **RLS off + sin auth = DB pública**. → **Supabase Auth + RLS por rol desde día 1** (infra primero).
4. 🔴 **Tablas fantasma**. → schema único versionado con migraciones; CI que falle si hay drift.
5. ⚠️ **Sin estado global / cache artesanal**. → **TanStack Query + Supabase Realtime** (server-state) + Zustand (UI). Clave para equipo multi-vendedor concurrente.
6. ⚠️ **God components** (Properties 55KB, Reports 34KB...). → componentes <300 líneas, Container/Presentational.
7. ⚠️ **Dos libs de charts** (recharts+reaviz). → quedarse con recharts.
8. ⚠️ **Cero testing**. → Vitest + Testing Library (mappers + scoring).
9. ⚠️ **Sin multi-tenant**. → **`agencia_id` en cada tabla + RLS por tenant desde día 1** (es SaaS para muchas agencias).
10. ⚠️ **`tasksService` MOCK en prod**. → tabla `tareas` real.
11. ⚠️ **`id TEXT` acoplado a Tokko** (ERP inmobiliario, no existe en autos). → `vehiculos.id UUID` + `external_id TEXT` aparte si hay sync.

## 7. ARQUITECTURA OBJETIVO RECOMENDADA

Monorepo (Turborepo) con 4 piezas sobre **una sola Supabase**:

```
1. WEB PÚBLICA SEO   2. SOFTWARE INTERNO   3. BOT WHATSAPP
   Next.js App Router    CRM (Next.js)         n8n + Evolution v2
   SSR/ISR               TanStack Query +      Whisper (scoring voz)
   catálogo indexable    Realtime + Zustand    escala a Chatwoot
   OG tags por auto      pipeline/CRUD/dash
        \                      |                      /
         └──────────► 4. SUPABASE (single source) ◄──┘
            Postgres multi-tenant + RLS ON + Auth (roles)
            Storage (autos-media) + Edge Functions + Realtime
```

| Pieza | Tech | Por qué |
|---|---|---|
| Web pública | Next.js 15 App Router (Vercel) SSR/ISR | SEO real, OG tags, sitemap, genera leads orgánicos |
| CRM interno | Next.js mismo repo (o Vite SPA con BrowserRouter) | forkea UI/services actuales; estado TanStack Query + Realtime + Zustand |
| Bot WhatsApp | n8n + Evolution v2 + Whisper + OpenRouter | reusa patrón mcpService/Chatwoot; Whisper para scoring por voz |
| Backend | Supabase | **multi-tenant + RLS + Auth día 1** |
| IA fotos | Edge Function → modelo imágenes | campo `variantes_ia_fotos JSONB` |
| Dashboard contable | tablas `operaciones`/`comisiones` + recharts | ventas/márgenes/comisiones |
| UI kit | Tailwind + **shadcn/ui de verdad** | esta vez instalado bien |
| Tipos | `supabase gen types` | fin del drift |
| Tooling | Turborepo + Vitest + Playwright (e2e) | compartir tipos/UI entre web y CRM |

**Decisión #1 antes de escribir una línea: multi-tenant + Auth + RLS. Es infra, va primero.**

## Archivos de referencia reales

- Código base (review): `C:\Users\Ignacio\Desktop\america-crm-f869076\`
- Gemelo: `C:\Users\Ignacio\Desktop\america-crm-ce5c978\`
- Otra versión (con zustand/pwa): `C:\Users\Ignacio\Desktop\America Crdozo CRM ZIP\`
- Dominio TS: `america-crm-f869076\types.ts`
- Schema DB: `america-crm-f869076\supabase\schema.sql` (+ `supabase_updates.sql`)
- Router: `america-crm-f869076\App.tsx`
- Shell: `america-crm-f869076\components\AppLayout.tsx`
- Services: `america-crm-f869076\services\*.ts`
- Auditorías previas (oro): `america-crm-ce5c978\MEGA_ANALISIS_CRM_V2.md`, `AUDITORIA_TECNICA_CRM_V1.md`
- Reglas multi-agente: `america-crm-f869076\AGENTS.md`
