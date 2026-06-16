# 04 — Roadmap / Timelapse trackeable

> Cronograma estimado, **ajustable**. Fecha base: semana del **16-jun-2026**. Las fechas son
> tentativas (dependen del ritmo real de Nacho/Sami + agentes). Este doc es la fuente del Gantt/timeline
> de la PM App (Tarea 1). Estados: ⬜ pendiente · 🟦 en curso · ✅ hecho · ⛔ bloqueado.

## Leyenda de hitos

| ID | Hito | Depende de |
|---|---|---|
| H0 | Mission control + harness montado | — |
| H1 | Infra base: Supabase multi-tenant + Auth + RLS + esquema vehículos | H0 |
| H2 | Caballito de Troya v1 (web + catálogo + bot→WhatsApp) en prod | H1 |
| H3 | Replicación a portales (los de API) + variantes IA básicas | H2 |
| H4 | Fase 1 Admin (contratos + scoring + dashboard contable) | H1 |
| H5 | Fase 3 Ventas: CRM + bot completo + Chatwoot | H1, H2 |
| H6 | Fase 2 Marketing completa (métricas ads + perfiles) | H3, H5 |
| H7 | Pulido + testing + multi-tenant probado con 2º cliente | H4, H5, H6 |

## Timeline estimado

```
2026   JUN        JUL              AGO              SEP            OCT
       │16──30│ │01──────31│   │01──────31│   │01──────30│  │01───
H0 ███ (esta semana)
H1     ████████  (infra: ~1.5-2 sem)
H2        ████████████       (Caballito de Troya: ~3-4 sem)
H3                  ██████████   (portales + variantes IA)
H4              ████████████      (Fase 1 Admin, en paralelo)
H5                       ████████████████  (Fase 3 Ventas)
H6                                  ██████████████ (Fase 2 Marketing)
H7                                            ████████ (pulido + 2º cliente)
```

## Detalle por sprint (quincenas)

### Sprint 0 — Setup (16–29 jun) · Hito H0 → H1
- ✅ Montar mission control (harness, docs, prompts) — *esta sesión*
- ⬜ **[DECISIÓN]** Confirmar PENDIENTES con Nacho (piloto, multi-tenant, WhatsApp arch, versión CRM)
- ⬜ Crear proyecto Supabase del proyecto + multi-tenant + Auth + RLS base
- ⬜ Migración del esquema `vehiculos` + `agencias` + `profiles/roles` (ver doc 05)
- ⬜ Generar tipos (`supabase gen types`), bootstrap monorepo + app `web`

### Sprint 1 — Caballito de Troya base (30 jun–13 jul) · Hito H2
- ⬜ Web pública Next.js: home épica + listado de catálogo (SSR/SEO) + ficha de vehículo
- ⬜ CRUD de stock (cargar/editar/borrar unidad, fotos, ficha técnica)
- ⬜ Cotizador (contado / cuotas / entrega+cuotas) dentro de cada unidad y global
- ⬜ Favoritos/carrito → WhatsApp con `wa.link` precargado
- ⬜ Botones a WhatsApp en todos lados

### Sprint 2 — Caballito de Troya wow (14–27 jul) · Hito H2/H3
- ⬜ Chatbot web (filtra/asesora → transición animada a WhatsApp con contexto)
- ⬜ Animaciones 3D: recorrido 360 de autos + de la agencia
- ⬜ Animación del proceso compra/venta/cotización/consignación
- ⬜ "Postulate para trabajar con nosotros"
- ⬜ Deploy a producción + SEO/sitemap/OG + research de referencias aplicado

### Sprint 3 — Replicación + Admin (28 jul–10 ago) · Hito H3/H4
- ⬜ Replicación a portales con API (ML) + catálogo WhatsApp + IG/FB
- ⬜ Variantes IA de fotos (v1)
- ⬜ Fase 1: dashboard contable + contratos automáticos

### Sprint 4 — Scoring + CRM (11–24 ago) · Hito H4/H5
- ⬜ Scoring por voz (Retell)
- ⬜ CRM: pipeline de leads + tareas + asignación de vendedores

### Sprint 5 — Bot + Chatwoot (25 ago–7 sep) · Hito H5
- ⬜ Chatbot WhatsApp completo (n8n + Evolution + Whisper)
- ⬜ Chatwoot integrado (derivación con contexto)
- ⬜ Métricas de ventas (bot + humano)

### Sprint 6 — Marketing + métricas (8–21 sep) · Hito H6
- ⬜ Métricas Meta Ads + perfiles de público + rendimiento por plataforma/catálogo

### Sprint 7 — Pulido + 2º cliente (22 sep–) · Hito H7
- ⬜ Testing, performance, multi-tenant probado con un 2º cliente, hardening de seguridad

## Notas de calendarización
- **H4 (Admin) corre en paralelo a H2/H3** porque depende solo de la infra (H1), no del Caballito.
- El orden real puede cambiar según qué necesite el **piloto** (ver PENDIENTES). Si el piloto pide
  CRM antes que portales, se reordena.
- Cada cierre de sprint → handoff + actualización de este doc + engram.
