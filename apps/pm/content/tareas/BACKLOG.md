# BACKLOG — Tareas del proyecto

> Lista maestra. Dos carriles: **🧑 Humanas** (Nacho/Sami) y **🤖 Agentes** (Claude Code / IDEs).
> Estados: ⬜ pendiente · 🟦 en curso · ✅ hecho · ⛔ bloqueado. Esta es la fuente del Kanban de la PM App.
> Convención de ID: `H-xx` humanas, `A-xx` agentes.

## 🧑 Tareas HUMANAS (Nacho / Sami)

| ID | Tarea | Prioridad | Estado | Notas |
|---|---|---|---|---|
| H-01 | Conseguir cliente **piloto** | 🔴 Alta | ⬜ | Define prioridades de fases (P-A) |
| H-02 | Decidir arquitectura **WhatsApp de vendedores** | 🔴 Alta | ⬜ | P-C — decisión grande |
| H-03 | Crear cuenta/proyecto **Supabase** del proyecto | 🔴 Alta | ✅ | Proyecto `wpbhctvpwemdmnneyfvu`, conectado vía MCP `supabase-agentbot` |
| H-04 | Disponer **VPS** (Contabo/Hostinger) para n8n + Evolution + Chatwoot | 🟠 Media | ⬜ | Para bot (Fase 3) |
| H-05 | Conseguir **credenciales Meta** (Business, Ads, IG/FB Graph) | 🟠 Media | ⬜ | Replicación + métricas; ¿Meta partner? |
| H-06 | Conseguir **branding del piloto** (logo, colores, fotos de la agencia) | 🟠 Media | ⬜ | Para personalizar el Caballito |
| H-07 | Cargar **stock inicial** del piloto (o datos demo realistas) | 🟠 Media | ⬜ | Para llenar el catálogo |
| H-08 | Definir **tasas/entidades de financiación** reales | 🟠 Media | ⬜ | T-6 — alimenta el cotizador |
| H-09 | Conseguir **template de contrato** | 🟢 Baja | ⬜ | Fase 1 (T-5) |
| H-10 | Definir **protocolo de scoring** (preguntas) | 🟢 Baja | ⬜ | Fase 1 |
| H-11 | Elegir **versión canónica del CRM viejo** | 🟢 Baja | ⬜ | P-F — para reuso de Fase 3 |
| H-12 | Confirmar **PENDIENTES** P-A a P-F | 🔴 Alta | ⬜ | Desbloquea decisiones |

## 🤖 Tareas AGENTES — Épica: Mission Control
| ID | Tarea | Estado |
|---|---|---|
| A-00 | Montar harness (docs, prompts, scaffolds) | ✅ |
| A-01 | Mantener handoffs/decisiones/engram al día | 🟦 continuo |

## 🤖 Épica: Infraestructura (Sprint 0)
| ID | Tarea | Estado | Depende |
|---|---|---|---|
| A-10 | Bootstrap monorepo + app `web` (Next.js 16) | ✅ | — (hecho mock-first, no esperó Supabase) |
| A-11 | Supabase: multi-tenant + Auth + RLS base | 🟦 | RLS + multi-tenant ✅ (verificado desde anon, precio_costo bloqueado). Auth/login CRM pendiente |
| A-12 | Migración esquema `agencias/profiles/vehiculos/fotos` (doc 05) | ✅ | 0001 init + 0002 seed (14 autos) + 0003 hardening, versionadas |
| A-13 | Generar tipos (`supabase gen types`) + setup de DX | ⬜ | A-12 — hoy tipos a mano en src/types |

## 🤖 Épica: Caballito de Troya (Tarea 2 → `.claude/prompts/TAREA-2-caballito-troya.md`)
| ID | Tarea | Estado |
|---|---|---|
| A-20 | Home pública épica + layout/branding | ✅ | Dirección B (confianza). Hero+trust+destacados+proceso+CTA |
| A-21 | Catálogo SSR (listado + filtros) + ficha de vehículo (SEO/OG) | ✅ | Filtros en URL + precio/año + chips rápidos en hero (16/06) |
| A-22 | CRUD de stock (cargar/editar/borrar, fotos, ficha técnica) | ⬜ | Necesita Supabase + Auth (H-03). Hoy es mock tipado |
| A-23 | Cotizador (contado/cuotas/entrega+cuotas) en unidad y global | ✅ | Sliders en vivo, sistema francés, → WhatsApp |
| A-24 | Favoritos/carrito → WhatsApp con `wa.link` precargado | ✅ | Zustand+persist, sheet, manda todos los favs |
| A-25 | Botones a WhatsApp en todos lados | ✅ | Card, ficha, header, flotante, cotizador, postulate |
| A-26 | Chatbot web → transición animada a WhatsApp con contexto | ⬜ | Pendiente próxima sesión |
| A-27 | Animaciones 3D: recorrido 360 autos + agencia | ⬜ | Pendiente (hay badge 360 listo para enchufar viewer) |
| A-28 | Animación proceso compra/venta/cotización/consignación | ✅ | Scrollytelling 2D (motion). Upgrade a 3D = futuro |
| A-29 | "Postulate para trabajar con nosotros" | ✅ | Form → WhatsApp con datos |
| A-30 | Research de referencias (webs épicas) aplicado al diseño | ✅ | 45+ refs catalogadas en docs/referencia |
| A-31 | Deploy producción + SEO/sitemap/OG | 🟦 | SEO/sitemap/robots/OG ✅. Deploy a Vercel ⬜ (repo agentbot-cars) |
| A-32 | Rediseño visual iOS-clean dark-minimal (oklch, AgentBot Cars) | 🟦 | Fundación ✅ (color marino/tipo/branding). Falta propagar a TODAS las rutas (Ola 2) |
| A-33 | Foto hero limpia (custom, sin watermark) | ⛔ | Nacho: guardar en `apps/web/public/hero-car.png` |
| A-34 | Conectar catálogo/ficha al backend real (Supabase) | ✅ | Desde DB, fotos imagin (decisión Nacho), RLS verificado |
| A-35 | MCP 21st.dev (`magic`) para mejorar UI | 🟦 | Registrado scope user; cargar al reiniciar sesión |

## 🤖 Épica: PM App (Tarea 1 → `.claude/prompts/TAREA-1-pm-app.md`)
| ID | Tarea | Estado |
|---|---|---|
| A-40 | App interna de Project Management (proyecto/fases/tareas/roadmap/objetivos) | ✅ |
| A-41 | Apartado Producto: mapa conceptual navegable + 11 simulaciones gráficas | ✅ |
| A-42 | Backend Supabase: tablas pma_ + RLS service-role-only + adaptador (feature-flag) | ✅ |
| A-43 | Revisión exhaustiva PM App (responsive/UX/UI/perf/fluidez) + más/mejores simulaciones | ⬜ pendiente (a pedido de Nacho, se hace después del deploy) |

## 🤖 Épicas futuras (resumen — se detallan al llegar)
- Replicación a portales (A-50…) · Variantes IA (A-60…) · Dashboard contable (A-70…)
- Contratos + Scoring (A-80…) · CRM + Bot WhatsApp + Chatwoot (A-90…) · Métricas (A-100…)

> Al avanzar, marcar estado acá y reflejar en la PM App + handoff de cierre.
