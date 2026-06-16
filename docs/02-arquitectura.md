# 02 — Arquitectura

> Esta arquitectura es el resultado del review del CRM inmobiliario América Cardozo
> (ver `referencia/america-cardozo-review.md`). Reusamos lo bueno, corregimos los errores de origen.

## Principio rector

El producto tiene **requerimientos opuestos** que NO entran en una sola app:
- El **catálogo público** necesita SSR / SEO / anónimo / OG tags.
- El **software interno** necesita Auth / Realtime / interactividad.
- El **bot** necesita orquestación de mensajería.

Meter todo en una SPA fue el pecado original del CRM viejo (HashRouter → cero SEO; sin Auth → DB pública).
**Separamos por responsabilidad, una sola base de datos.**

## Diagrama

```
┌─────────────────────────────────────────────────────────────────────┐
│                      MONOREPO (raíz = este mission control)           │
├──────────────────────┬──────────────────────┬───────────────────────┤
│  1. WEB PÚBLICA SEO   │  2. SOFTWARE INTERNO │   3. BOT WHATSAPP      │
│  Next.js App Router   │  Next.js (CRM/dash)  │   n8n + Evolution v2  │
│  SSR / ISR            │  Auth + Realtime     │                       │
│  - Catálogo indexable │  - Pipeline leads    │  - Filtra/asesora     │
│  - Ficha auto + OG    │  - Vehículos CRUD    │  - Scoring por voz    │
│  - Cotizador + 360 3D │  - Dashboard contable│  - Agenda visitas     │
│  - Favoritos→WhatsApp │  - Tareas + métricas │  - Escala a Chatwoot  │
│  - Postulate          │  - Catálogo replic.  │                       │
└──────────┬───────────┴──────────┬───────────┴───────────┬───────────┘
           │                      │                        │
           └──────────────┬───────┴────────────────────────┘
                          ▼
         ┌────────────────────────────────────────┐
         │  4. BACKEND: Supabase (single source)   │
         │  - Postgres (MULTI-TENANT, RLS ON)      │
         │  - Auth (roles: dueño/gerente/sup/vend) │
         │  - Storage (autos-media)                │
         │  - Edge Functions (secrets, IA, OAuth)  │
         │  - Realtime (CRM en vivo)               │
         └────────────────────────────────────────┘
```

## Stack final

| Pieza | Tecnología | Por qué |
|---|---|---|
| **Web pública** | Next.js **16** App Router (Vercel), SSR/ISR | SEO real, OG tags por vehículo (preview en WhatsApp), sitemap dinámico, `next/image` para fotos pesadas. Genera tráfico y leads orgánicos. *(Nota: el plan decía 15; `create-next-app` instaló 16 — el latest estable. Decisión: quedarse en 16. `params`/`searchParams` ahora son `Promise`.)* |
| **3D / animaciones** | React Three Fiber + drei + GSAP + Framer Motion + Lenis (smooth scroll) | Recorridos 360, animaciones del proceso de compra, transiciones futuristas. Performance con lazy-load del canvas 3D. |
| **CRM interno** | Next.js (mismo repo), rutas protegidas `(app)/` | Forkea UI/services del CRM viejo. Estado: **TanStack Query + Supabase Realtime + Zustand (solo UI)**. |
| **Bot WhatsApp** | n8n + Evolution API v2 + Whisper + OpenRouter | Reusa patrón `mcpService`/Chatwoot existente. Whisper para scoring por voz. Stack habitual de Nacho. |
| **Backend** | Supabase | DB + Auth + Storage + Edge Functions + Realtime. **Multi-tenant + RLS desde el día 1.** |
| **UI kit** | Tailwind + shadcn/ui (instalado de verdad) | Componentes consistentes. (El CRM viejo tenía las deps de cva pero NO shadcn real.) |
| **Tipos** | `supabase gen types typescript` | Fin del drift manual `types.ts ↔ schema.sql`. Una sola fuente de verdad: la DB. |
| **Tooling** | Turborepo (cuando haya 2+ apps) + Vitest + Playwright (e2e catálogo) | Compartir tipos/UI entre web y CRM. |
| **Infra/hosting** | Vercel (web/CRM) + VPS Contabo/Hostinger (n8n, Evolution, Chatwoot) | Lo que ya usa Nacho. |

## Reglas de arquitectura (heredadas del review)

1. **Multi-tenant + Auth + RLS = decisión #1.** `agencia_id UUID` en cada tabla. RLS por tenant
   (`agencia_id = (auth.jwt() ->> 'agencia_id')`) y por rol. Aunque arranque con un cliente, va desde el inicio.
2. **Tipos generados desde la DB.** Nada de traducir columnas a mano por service.
3. **Migraciones versionadas.** Toda tabla que un service toca DEBE existir en una migración. CI que falle si hay drift.
4. **Componentes < 300 líneas.** Container/Presentational. Nada de god-components de 50KB.
5. **Una sola lib de charts** (recharts).
6. **Testing en lo crítico** (mappers, scoring, cotizador, RLS).
7. **Secrets solo en Edge Functions / env del server.** Nunca en el cliente.

## Reuso del CRM viejo (qué se forkea)
Service Layer, Edge Functions de secrets, storageService, AppLayout (sidebar premium), ToastContext,
OptimizedImage, pipeline de leads (agnóstico), modelo de visitas (→ test drive), dashboardService, mcpService.
Detalle y mapeo `propiedad → vehículo` en `referencia/america-cardozo-review.md` §4 y §5.

## Integraciones (confirmadas y a evaluar)

| Integración | Estado | Notas |
|---|---|---|
| WhatsApp Business API / Evolution v2 | Confirmado | Bot + mensajería |
| Chatwoot | Confirmado | Panel de vendedores |
| Meta Ads / IG Graph / FB Graph | Confirmado | Métricas + publicación |
| Supabase / n8n | Confirmado | Backend + automatización |
| Retell (voz scoring) | A evaluar | 1ª opción |
| Generación imágenes IA (variantes) | A evaluar | Veo 3 / Flux / nano-banana |
| ML Autos / DeMotores / OLX / Alamaula | A evaluar viabilidad de API | Ver PENDIENTES — algunos sin API → semi-automatización |
| Firma digital (DocuSign / propia) | A evaluar | Ver PENDIENTES |
