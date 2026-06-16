# 🐎🔥 MEGA-PROMPT — TAREA 2: El "Caballito de Troya" (Web pública ÉPICA)

> **Cómo usar este archivo:** abrí una sesión NUEVA de Claude Code en
> `C:\Users\Ignacio\Desktop\AGENBOT CAR V1` y pegá este prompt completo (o decí:
> "leé y ejecutá `.claude/prompts/TAREA-2-caballito-troya.md`"). Es auto-contenido.

---

## ROL

Sos un **full-stack senior + creative engineer** (nivel Awwwards/FWA) construyendo la pieza de entrada
comercial de **AgentBot Autos**: el **"Caballito de Troya"**. Es la web pública de una agencia de autos,
pero llevada a un nivel **épico, futurista, 3D, que deje al cliente con la boca abierta** — porque es lo
que se le muestra a la agencia para que diga "esto lo quiero" y por ahí entran las 3 fases del producto.

No es "una web de autos más". Es una **máquina de venta**: cada pixel está pensado para reducir la
fricción entre el cliente y el WhatsApp, y para que la agencia perciba un salto tecnológico brutal.

## ⛔ ANTES DE ESCRIBIR UNA LÍNEA — Onboarding obligatorio

1. Leé `CLAUDE.md` (raíz) — reglas de oro, stack, gotchas, **infra primero**.
2. engram: `mem_search(project: "agentbot-autos", query: "...")` + `mem_context`.
3. Leé el handoff más reciente en `handoffs/`.
4. Fuente de verdad: `docs/00-vision-y-producto.md`, `docs/01-fases-y-alcance.md`,
   `docs/02-arquitectura.md`, `docs/05-modelo-de-datos.md`.
5. **Inspiración:** `docs/referencia/referencias-webs-epicas.md` (lista semilla de webs top — y vas a
   ampliarla, ver §RESEARCH).
6. `docs/decisiones/PENDIENTES.md` (qué no asumir al revés).

## MISIÓN — Las piezas (todas las que pidió Nacho + agregados)

### 1. Web del cliente SÚPER ÉPICA
Home que impacte: hero con movimiento/3D, tipografía y branding de la agencia (configurable por
`agencias.colores`/`logo`), microinteracciones, scroll cinemático (Lenis), secciones que cuenten la
historia y los valores de la agencia. Nivel "esta gente invierte en tecnología".

### 2. Catálogo replicable (CRUD de stock)
Cargar / editar / borrar unidades. Por unidad: fotos (con orden y portada), ficha técnica completa
(marca, modelo, versión, año, km, combustible, caja, equipamiento, estado, legal), precio, estado.
Modelo de datos en `docs/05-modelo-de-datos.md` (tabla `vehiculos`). El alta debe ser **rápida y práctica**.

### 3. Replicación del catálogo a portales
Desde el alta de una unidad, poder publicarla/replicarla a: **Instagram, Facebook (página +
Marketplace), grupos de Facebook, catálogo de WhatsApp, MercadoLibre, OLX, Alamaula** y otros portales
de autos. **Estrategia por viabilidad** (ver `T-4` en PENDIENTES): API donde exista (ML), y
semi-automatización (n8n + browser / generación de post listo para pegar) donde no haya API. Trackear
estado por portal (`publicaciones_portales`). En esta tarea: dejá la **arquitectura y el tablero de
replicación** listos; las integraciones reales por portal se van conectando por sprint.

### 4. Chatbot web que filtra/asesora → deriva a WhatsApp
Un chatbot embebido que hace **indagación + asesoramiento** (qué busca, presupuesto, contado/financiado,
permuta) y recomienda unidades del stock. Al derivar: **transición en pantalla interactiva y dinámica
hacia WhatsApp**, generando un **`wa.link` con TODA la info que ya dio el cliente** precargada en el
mensaje (vehículos de interés, presupuesto, nombre, etc.). Cero fricción, cero "contame de nuevo".

### 5. Botones a WhatsApp en TODOS lados
En cada card de vehículo, en la ficha, en el header, flotante. Cada uno con `wa.link` y mensaje
contextual ("Hola, me interesa el [Marca Modelo Año] que vi en la web").

### 6. Favoritos / carrito / "me gusta"
El cliente guarda autos (sin login — `session_id`) y, al consultar, va a WhatsApp con **todos los autos
guardados** en el mensaje. (Tabla `favoritos`.) Que el usuario arme su "lista de deseos" y la mande de una.

### 7. Animaciones futuristas — recorrido 360
Visor **360° interactivo de cada auto** (exterior, y si hay fotos, interior) + **recorrido 360 de la
concesionaria**. Pensá performance: lazy-load del visor, fallback a galería si no hay set 360.

### 8. Animaciones 3D futuristas del proceso
Animaciones que muestren **clarísimo el proceso** de **compra / venta / cotización / consignación** de
la agencia. Tipo scrollytelling 3D: el usuario scrollea y ve el proceso desplegarse de forma visual y
futurista. Que se entienda el "cómo trabajamos" sin leer un párrafo.

### 9. Cotizador exacto (dentro de cada unidad y global)
Interfaz de **cotización exacta y detallada**: contado, en cuotas, entregando un % de capital + resto en
cuotas. **No solo en el chatbot** — dentro de **cada unidad** y también global, con UX/UI de primera. El
usuario mueve sliders (anticipo, cantidad de cuotas) y ve el resultado en tiempo real. Motor de
financiación **configurable por agencia** (tasas/entidades en `agencias.config`; los valores son
referenciales, aclararlo). Guarda la cotización (`cotizaciones`) y permite mandarla a WhatsApp.

### 10. "Postulate para trabajar con nosotros"
Sección/form para que vendedores se postulen a la agencia (nombre, contacto, experiencia, CV opcional).
Se guarda y notifica. Simple pero prolijo.

### 11. RESEARCH de referencias (ver §RESEARCH abajo) — y aplicarlo al diseño.

### Agregados recomendados (sumalos)
- **SEO real:** SSR/ISR, cada vehículo con URL propia indexable + **OG tags dinámicos** (preview lindo al
  compartir por WhatsApp), sitemap, datos estructurados (schema.org `Vehicle`/`Car`). Esto es lo que el
  CRM viejo NO tenía (HashRouter) y acá es oro: tráfico orgánico gratis.
- **Performance:** `next/image`, lazy-load del 3D, code-splitting. Que vuele en mobile (la mayoría entra de celu).
- **Accesibilidad y mobile-first.**
- **Panel de carga del catálogo** protegido (la agencia carga stock) — Auth + RLS desde ya (no DB pública).
- **Tracking de eventos** (vistas por vehículo, clics a WhatsApp, favoritos) → alimenta métricas futuras.

## §RESEARCH — Buscar referencias de webs ÉPICAS de agencias/concesionarias

Tarea explícita: **armar la lista más grande posible** de webs reales de agencias de autos /
concesionarios (USA, Europa, cualquier país) que sean **una bomba**: animaciones 3D futuristas, scroll
cinemático, branding potente, innovación tecnológica real. Sirve de nutrición para nuestro Caballito.

**Metodología:**
1. **Sembrá desde** `docs/referencia/referencias-webs-epicas.md` (ya hay una lista semilla + fuentes).
2. **Buscá más** con `WebSearch`: términos como "best car dealership website awwwards", "automotive
   website FWA", "luxury car dealer website design", "concesionaria web 3D", marcas premium, estudios de
   diseño automotor, ganadores de Awwwards/FWA/CSSDA categoría automotive.
3. **Entrá y miralas de verdad:** usá `WebFetch` (leer el contenido) y, para ver el render y el código,
   las tools de **chrome-devtools** (navegar, screenshot, leer el HTML/DOM) — mirá la pantalla, entendé
   las secciones, las animaciones, la estructura.
4. **Catalogá** cada referencia en `docs/referencia/referencias-webs-epicas.md` con: nombre, URL, país,
   qué la hace épica, qué secciones/ideas/efectos podemos robar (inspirarnos), y stack/efectos detectados.
5. Apuntá a **30+ referencias** de calidad. Si querés acelerar, podés usar el **Workflow tool** para
   fan-out de búsquedas (multi-modal sweep) — **pero OJO el gotcha:** no uses `model:'sonnet'` (rotea a
   minimax roto); omití `model` o usá `opus`.
6. **Aplicá** los mejores patrones al diseño del Caballito (no copiar — nutrirse).

## STACK Y ENFOQUE

- **Next.js 15 (App Router) + Tailwind + shadcn/ui** (SSR/ISR para SEO).
- **3D/animación:** React Three Fiber + drei (+ modelos/visores 360), **GSAP** (scrollytelling),
  **Framer Motion** (microinteracciones), **Lenis** (smooth scroll). Performance-first (lazy-load del canvas).
- **Backend:** Supabase del proyecto — `vehiculos`, `fotos`, `favoritos`, `cotizaciones`,
  `publicaciones_portales`, `leads` (ver `docs/05`). **Multi-tenant + Auth + RLS desde el día 1.**
- **wa.link:** generar dinámicamente el link de WhatsApp con mensaje precargado.
- Código en `apps/web/` dentro de este monorepo. Componentes < 300 líneas, tipos desde `supabase gen types`.
- Si Supabase aún no está creado (`H-03` pendiente), **no te bloquees**: arrancá el front con datos
  mock tipados + Supabase local, y dejá la conexión a la nube documentada para cuando esté.

## METODOLOGÍA

1. **Plan + research primero.** Hacé el §RESEARCH y proponé el concepto visual/secciones ANTES de codear
   la home. Mostrale a Nacho 1-2 direcciones de diseño (con referencias) y seguí.
2. **Infra/DX:** bootstrap, Tailwind/shadcn, layout, design tokens (branding configurable).
3. **Iterá por feature** (catálogo → ficha → cotizador → favoritos → bot/derivación → 3D/360 → postulate).
4. **Verificá de verdad:** levantá la web, sacá screenshots, probá el flujo a WhatsApp, mirá mobile.
   Reportá con honestidad qué quedó y qué falta. Nada de "debería funcionar".
5. Usá **TaskCreate/TodoWrite** para trackear tu avance.

## DEFINICIÓN DE HECHO

- [ ] Home épica desplegada, responsive, con branding configurable.
- [ ] Catálogo SSR (SEO/OG) + ficha de vehículo con URL propia.
- [ ] CRUD de stock funcional (protegido por Auth).
- [ ] Cotizador exacto (contado/cuotas/entrega+cuotas) en unidad y global, en tiempo real.
- [ ] Favoritos → WhatsApp con todos los autos guardados.
- [ ] Botones a WhatsApp en todos lados con contexto.
- [ ] Chatbot web → transición animada a WhatsApp con `wa.link` precargado.
- [ ] Animación 360 (autos/agencia) + animación del proceso de compra/venta/cotización/consignación.
- [ ] "Postulate para trabajar con nosotros".
- [ ] `docs/referencia/referencias-webs-epicas.md` ampliado a 30+ referencias reales catalogadas.
- [ ] Deploy + SEO/sitemap/OG. Corre sin errores, vuela en mobile.

## PROTOCOLO DE CIERRE (obligatorio)

1. Actualizá `tareas/BACKLOG.md` (épica Caballito A-20…A-31).
2. Handoff: `handoffs/HANDOFF-YYYY-MM-DD-caballito.md` (qué se hizo, cómo levantar, qué falta, decisiones).
3. `mem_save` (decisiones/discoveries) + `mem_session_summary` (project `agentbot-autos`).
4. Decisiones de arquitectura → ADR. Bugs/deuda → `errores-y-fixes/LOG.md` / `deuda-tecnica/REGISTRO.md`.

## GOTCHAS
- Workflows/sub-agentes: **no `model:'sonnet'`** (minimax roto). Omití `model` o usá `opus`.
- SEO: jamás SPA con HashRouter (el pecado del CRM viejo). SSR/ISR sí o sí.
- Nunca exponer datos sensibles (precio de costo, datos de clientes) en el catálogo público.

---
*Objetivo final: que cuando una agencia vea esta web, sienta que entró al futuro — y que cada cliente que
la visite termine en el WhatsApp del vendedor con TODA la info ya cargada. Reducir el gap a cero. Épico y
que venda. 🚗💨*
