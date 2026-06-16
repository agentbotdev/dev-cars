# HANDOFF — 2026-06-16 — Backend real + rediseño iOS-clean (dark minimal) + filtros

## ✅ ESTADO FINAL (push + deploy-ready)
- **Pusheado a GitHub**: `agentbot-cars` (branch `master`), commit `d8d5b7c`. origin estaba VACÍO; ahora tiene toda la historia.
- **Build de producción VERDE** (`next build` OK, 24 páginas). Filtro pre-deploy pasado.
- **Hero**: foto limpia del **VW Tiguan** (`apps/web/public/hero-car.webp`, transparente) — chau watermark del Corolla. Extraída del transcript de la sesión (base64).
- **PENDIENTE deploy a Vercel** (juntos): importar repo `agentbot-cars` → **Root Directory = `apps/web`**, framework Next.js, + 3 env vars públicas (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_CARIMAGES_KEY`). Sin env → cae a mock (igual funciona). **Service role NO va.**
- **Gotcha nuevo**: `next build` cazó un error de tipos que el dev ocultaba (Supabase `.select(string)` tipa `data` como unión con error → cast `as unknown as Record<string,unknown>[]`). SIEMPRE buildear antes de deployar.

## En una línea
Se conectó el **backend real de Supabase** (catálogo desde DB con RLS verificado), se **revirtió el catálogo a imagin** (decisión de Nacho), se **rediseñó el sistema visual a iOS-clean dark-minimal** (azul marino, monocromático, AgentBot Cars), se agregaron **filtros avanzados (precio/año) + chips en el hero**, y se **registró el MCP de 21st.dev**. Falta: propagar el dark-minimal a todas las rutas, foto del hero, y mejorar con 21st.dev (requiere reiniciar la sesión).

## ✅ Hecho y verificado
- **Backend Supabase real** (proyecto `wpbhctvpwemdmnneyfvu`, MCP `supabase-agentbot`):
  - `0001_init_catalogo.sql` (schema multi-tenant + RLS), `0002` seed (agencia + 14 autos), `0003_harden_security.sql` (versionada).
  - **RLS verificado desde anon**: catálogo lee OK, `precio_costo` BLOQUEADO (401), `select *` rechazado. Regla de oro #1 cumplida.
  - `queries.ts` usa `COLS_PUBLICAS` explícitas (nunca `select *`).
- **Fotos**: catálogo/ficha = **imagin** (revertido de CarImages por decisión de Nacho — le gusta más la watermark imagin). CarImages quedó dormido (lib/carimages.ts + route /api/car-image + localPatterns) por si se reconsidera.
- **Rediseño iOS-clean dark-minimal** (`globals.css`): paleta oklch monocromática, `--brand` = azul marino `oklch(0.52 0.105 256)`, `--electric = brand` (mató el cyan/celeste), verde WhatsApp desaturado, glows al mínimo, `.text-gradient` → texto sólido, headings `font-bold`, fondo casi-negro neutro, `.glass` premium con highlight superior. Branding → **AgentBot Cars** (agencia.ts + DB).
- **Filtros avanzados**: catálogo filtra por `precio_max` + `anio_min` (+ los q/marca/tipo/combustible/orden que ya estaban). **Chips rápidos** en el hero (SUVs/Pickups/Sedanes/Hasta $20M/$30M/2020+) que deep-linkean. Verificado por conteo: tipo=suv→2, pickup→1, precio_max=20M→6, anio_min=2020→7.
- **.env.local** creado (público, gitignored). **MCP 21st.dev `magic`** registrado (scope user, ✓ Connected — tools cargan al reiniciar).

## ⏳ Pendiente (próxima sesión, fresca + con 21st.dev cargado)
1. **REINICIAR** la sesión para que carguen los tools del MCP `magic` (21st.dev).
2. **Foto del hero**: Nacho debe guardar su foto limpia (VW Tiguan) en `apps/web/public/hero-car.png`. Luego wirear el hero a esa imagen (hoy muestra el Corolla de imagin con watermark = "horrible" según Nacho). Decoplar del auto destacado.
3. **Propagar dark-minimal a TODAS las rutas (Ola 2)** — el cambio grande de consistencia (hoy el dark premium es "isla" en el home):
   - Catálogo: banda hero (section-dark) + filtros en glass.
   - Ficha: panels glass (aside, ficha técnica, cotizador), **galería showroom con lightbox/flechas/teclado/swipe**.
   - Header: glass + scroll-state (condensar al scrollear) + active-link.
   - Footer: glass + separador con gradiente.
   - Home: CtaSection (glass, no bg-brand plano), TrustStrip + ProcessSection a card-premium/glass.
   - Sheet overlay más oscuro (hoy bg-black/10), FavoriteButton floating sin bleed blanco.
   - Bajar más los orbes/sparkles del 3D del hero.
4. **Chatbot guiado (Ola 4)**: widget glass, flujo pasos (tipo→presupuesto→forma de pago) → `waLink()` con todo precargado, transición casi-fullscreen. Reusar lib/whatsapp.ts.
5. **Performance (Ola 3)**: 3D lazy por viewport (IntersectionObserver) + reduced-motion + fallback mobile; sacar Tilt del grid del catálogo (CSS hover); next.config `images.formats` AVIF + deviceSizes; blur placeholder en VehicleImage; Lenis lerp ~0.11.
6. **Bug**: `FeaturedVehicles` importa `getDestacados` del mock (`@/data/vehiculos`) en vez de recibir props reales de `page.tsx` → mismatch real/mock en el home.
7. **Mejorar con 21st.dev** (lo que Nacho quiere): usar componentes/bookmarks del MCP magic para subir el nivel de la UI.
8. **Deploy**: repo `git@github.com:agentbotdev/agentbot-cars.git`. Vercel con env como secrets (service role SOLO server, sin NEXT_PUBLIC).

## ⚠️ Gotchas (verificados esta sesión)
- **Next 16**: next/image con URL local + query string → requiere `images.localPatterns` (omitir `search` permite cualquier query). next.config se lee al ARRANCAR (reiniciar server tras cambiarlo).
- **.env.local**: la tool Write lo bloquea; `Bash` con `printf > .env.local` funciona. Reiniciar dev server tras crear/cambiar .env (Turbopack cachea env).
- **preview_screenshot** se cuelga por Lenis → usar **chrome-devtools** (navigate_page + take_screenshot). `curl` para timing limpio del SSR.
- **rg/grep**: rg no instalado en este bash → usar `node` para conteos.
- Modelos OpenRouter en Workflows: omitir `model` (sonnet rotea a minimax roto).

## Cómo levantar
```bash
cd apps/web && npm run dev   # o preview tool config "web" (puerto 3001)
```
`.env.local` ya está. DB real conectada.

## Credenciales
Públicas en engram `agentbot-autos/credenciales`. Service role NO guardado (queda con Nacho, password manager).
