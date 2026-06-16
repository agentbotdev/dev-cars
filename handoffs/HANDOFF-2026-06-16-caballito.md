# HANDOFF — 2026-06-16 — Caballito de Troya (web pública) — MVP del núcleo

## En una línea
Se construyó y verificó el **núcleo demostrable** de la web pública del Caballito en
`apps/web` (Next.js 16 + Tailwind v4 + shadcn): Home épica, catálogo SSR, ficha con SEO/OG,
cotizador, favoritos→WhatsApp y postulación. Todo **mock-first** (sin Supabase aún).

## ⚡ UPDATE (misma fecha) — Rework visual épico (tras feedback de Nacho)
Nacho pidió subir mucho el nivel (glass, 3D, iOS, animaciones). Hecho — ver engram `caballito/rework-visual`:
- **Fotos reales** vía imagin.studio CDN (multi-ángulo, fondo limpio; key demo "img" → watermark).
- **14 modelos reales AR** + precios en ARS (data/vehiculos.ts).
- **Design system épico** (CSS plano, NO @utility): section-dark, glass/glass-dark, glow, text-gradient, card-premium.
- **Hero dark cinematic + 3D R3F** (blob distort + sparkles) + glass + auto flotando.
- **Cards premium** con tilt 3D al mouse + glow + glass badges + scroll reveals (componentes ui/tilt, ui/reveal).
- ⚠️ Gotcha: Tailwind v4 `@utility` con gradientes/color-mix NO genera → usar CSS plano.
- **Falta llevar al nuevo nivel**: ficha de vehículo, secciones home (trust/process/cta), 360 spin (frames imagin), chatbot web, header glass sobre hero.

## Qué se hizo (verificado en navegador, no "debería andar")
- **Stack montado**: Next.js **16.2.9** + React 19 + Tailwind **v4** + shadcn **base-nova (Base UI)** + motion + lenis + zustand.
- **Home** (`/`): hero con buscador, franja de confianza, destacados, "Cómo trabajamos" (scrollytelling), CTA, footer. Branding configurable por agencia.
- **Catálogo** (`/catalogo`): SSR, filtros (búsqueda/marca/tipo/combustible/orden) reflejados en la URL (indexable/compartible), cards premium.
- **Ficha** (`/vehiculo/[slug]`): URL propia, `generateMetadata`+OG dinámico (preview WhatsApp), `generateStaticParams`, schema.org `Car` (JSON-LD), galería, ficha técnica, confianza/papeles, equipamiento, cotizador embebido.
- **Cotizador**: en unidad (ficha) y global (`/cotizador`). Sliders en vivo, sistema francés, contado/cuotas. → WhatsApp.
- **Favoritos**: zustand+persist (localStorage), sheet lateral, manda TODOS los favs a WhatsApp. Verificado (corazón rojo + contador).
- **WhatsApp en todos lados**: card, ficha, header, flotante, cotizador, favoritos, postulate — todos con `wa.me` + mensaje contextual.
- **Postulate** (`/postulate`): form que deriva a WhatsApp con los datos.
- **SEO técnico**: `sitemap.ts` (incluye todas las fichas) + `robots.ts` + OG/metadata base.
- **Research**: `docs/referencia/referencias-webs-epicas.md` ampliado a **45+ referencias** (Lusion/Gemini, Carvana, Kavak, etc.).

## Cómo levantar
```bash
cd "apps/web" && npm run dev      # http://localhost:3000
# o vía preview tool: config "web" en .claude/launch.json (puerto 3001)
```
- Node 24, npm 11. Deps ya instaladas.

## Qué FALTA (para el DoD completo del mega-prompt)
- **CRUD de stock + Auth** (A-22): necesita Supabase (H-03). Hoy el stock es mock tipado en `src/data/`.
- **Chatbot web → WhatsApp** (A-26): pendiente.
- **Visor 360 real** (A-27): hay badge "Recorrido 360°" listo; falta el viewer (Carvana-style). El proceso (A-28) está en 2D scrollytelling; upgrade a 3D = futuro.
- **Deploy a Vercel** (A-31): SEO/sitemap/OG hechos; falta deployar (Vercel CLI no instalado).
- **Conexión Supabase**: reemplazar `src/data/{agencia,vehiculos}.ts` por queries; regenerar tipos con `supabase gen types` (hoy los tipos están en `src/types/index.ts`).

## Decisiones tomadas (esta sesión)
- **Dirección de diseño = B "Confianza clara"** (estilo Kavak/Carvana), elegida por Nacho. Claro pero con toques premium.
- **Next.js 16** (no 15 como decía el doc): create-next-app instala el latest; me quedé en 16 (más nuevo/capaz). Doc 02 actualizado con nota.
- **Mock-first**: backend después (Nacho lo confirmó). Branding configurable listo para multi-tenant (`lib/brand.ts`).
- **Agencia demo inventada**: "NÓMADA Autos" (Córdoba). WhatsApp es placeholder demo `5493510000000` — cambiar por real.

## Gotchas (ver engram: `caballito/gotchas-stack`)
- shadcn base-nova usa **Base UI, NO Radix** → `render={}` en vez de `asChild`; los `*Trigger` ya son `<button>`.
- **lucide-react sacó los íconos de marca** (Facebook/Instagram) → SVG inline.
- **Lenis** rompe el screenshot del preview tool (rAF → nunca idle) → verificar con chrome-devtools.
- **Turbopack cachea errores** → reiniciar dev server tras arreglar.
- Next 16: `params`/`searchParams` son **Promise** (await).

## Próximos pasos sugeridos
1. Nacho: crear proyecto Supabase (H-03) → conectar catálogo real + CRUD + Auth.
2. Conseguir branding + stock + WhatsApp reales del piloto (H-06/07) → swapear la agencia demo.
3. Deploy a Vercel (A-31).
4. Próxima sesión: chatbot web (A-26) y/o visor 360 (A-27).

## Archivos clave
- `apps/web/src/data/` — agencia + vehículos demo (mock).
- `apps/web/src/types/index.ts` — tipos del dominio (→ reemplazar por `supabase gen types`).
- `apps/web/src/lib/` — `brand.ts` (multi-tenant), `whatsapp.ts` (wa.link), `cotizador.ts` (financiación), `format.ts`.
- `apps/web/src/components/` — home/, vehiculos/, cotizador/, favoritos/, whatsapp/, layout/, postulate/.
- `apps/web/src/app/` — page (home), catalogo/, vehiculo/[slug]/, cotizador/, postulate/, sitemap.ts, robots.ts.
- `apps/web/src/components/ui/` — tilt.tsx (3D mouse), reveal.tsx (scroll reveal). `home/hero-3d-scene.tsx` (R3F).

## 🎯 PRÓXIMA SESIÓN — plan (feedback de Nacho del 2026-06-16, 2da ronda)
Orden sugerido (Nacho: "vamos paso a paso", "correcciones finas las paso después"):
1. **Conectar Supabase AgentBot Cars** — Nacho agrega el MCP `supabase-agentbot` (project_ref `wpbhctvpwemdmnneyfvu`, cuenta nueva) + OAuth. Ver engram `agentbot-autos/supabase-backend`. El MCP personal (mcp__53800eab) NO se toca. Token sbp_ a rotar (no guardar).
2. **Dark theme global** — Nacho quiere dejar el blanco "default": ir a fondo OSCURO gris con degradés sutiles en movimiento, futurista pero iOS clean. Revisar el verde WhatsApp + azul brand (le parecen "chillón/raro"). Toca todo el design system.
3. **Performance** — "la veo lenta": lazy-load del 3D (R3F), optimizar imágenes imagin (priority/sizes), revisar Lenis.
4. **360 spin navegable** (Nacho lo pidió explícito, "SÍ se puede"): visor que gira el auto con drag (mouse/touch) usando los frames 360 de imagin (angle 200+ o los múltiples ángulos). Estilo Carvana. En la ficha (y quizás hero).
5. **Chatbot web** completo: proceso de venta, UX/UI dinámico interactivo, deriva a wa.link con transición casi fullscreen (CTA grande interactivo). Pieza grande.
6. Propagar nivel épico a ficha + secciones home (trust/process/cta) + header glass sobre hero.
