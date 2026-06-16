# LOG de Errores y Fixes

> Cada error/bug que aparezca se registra acá: qué pasó, root cause, cómo se arregló. También errores de
> razonamiento o supuestos falsos que corregimos. Formato: una entrada por error, lo más nuevo arriba.

---

## 2026-06-16 — PM App en Vercel: vistas vacías (filesystem serverless)
- **Qué pasó:** Deployada en Vercel, Roadmap/Bitácora/Objetivos/Overview salían vacías ("no se encontraron hitos") y Memoria vacía. Tasks/Producto sí andaban.
- **Root cause:** Esas vistas leen los `.md` del mission control y el SQLite de engram desde el **filesystem local** (vía `findRoot` + `fs`). En Vercel (serverless, deploy standalone de `apps/pm`) esos archivos NO existen → parsers devuelven `[]`.
- **Fix:** Bundlear el contenido DENTRO de la app: script `apps/pm/scripts/sync-content.mjs` (corre en `prebuild`/`predev`) copia `tareas/`, `docs/`, `handoffs/`, etc. a `apps/pm/content/` y exporta engram a `content/engram.json`. `paths.ts#findRoot` cae a `apps/pm/content/` si no hay root vivo; `engram-reader` cae a `content/engram.json`. Local sigue usando los archivos vivos (fresco + bidireccional); Vercel usa el bundle. Verificado: las 5 vistas traen data en prod.
- **Lección:** una app que lee el filesystem local NO funciona en serverless sin bundlear el contenido o moverlo a DB. Decidir el modelo de datos pensando en el target de deploy.

## 2026-06-16 — `next build` cazó error de tipos Supabase `.select(string)` (pre-deploy)
- **Qué pasó:** Antes de pushear/deployar corrí `next build` y FALLÓ con TS error en `queries.ts`: `data.map(mapRow)` sobre el resultado de un `.select(COLS_PUBLICAS)`.
- **Root cause:** Con `.select(<string>)` el cliente de Supabase tipa `data` como una unión que incluye `GenericStringError`, NO asignable a `Record<string, unknown>` (param de `mapRow`). El dev server NO type-checkea estricto (HMR on-demand), por eso no se vio antes.
- **Fix:** Cast seguro `(data as unknown as Record<string, unknown>[]).map(mapRow)` en getVehiculos/getDestacados y `mapRow(data as unknown as Record<string, unknown>)` en getVehiculoBySlug. Build verde (24 páginas).
- **Lección:** SIEMPRE `next build` ANTES de deployar — caza errores de tipo/lint que el dev oculta. (Bonus: la foto del hero pegada en el chat NO está en disco; se extrae del transcript `.jsonl` de la sesión decodificando el base64 del bloque image → `public/hero-car.webp`.)

## 2026-06-16 — Caballito (web): Base UI ≠ Radix · lucide sin brand-icons · Lenis rompe screenshot
- **Qué pasó:** Al verificar la web en el navegador aparecieron 3 errores reales: (1) compilación rota por `import { Facebook, Instagram } from "lucide-react"`; (2) hydration error `<button> dentro de <button>` en el header/favoritos; (3) el screenshot del preview tool daba timeout 30s aunque la página devolvía 200.
- **Root cause:** (1) lucide-react **removió los íconos de marca**. (2) shadcn preset **base-nova usa Base UI, NO Radix** → no existe `asChild`; los `SheetTrigger`/`DialogTrigger` YA son `<button>`, y yo anidaba otro `<button>`. (3) **Lenis** corre un loop `requestAnimationFrame` continuo → la página nunca queda "idle" → el screenshot que espera reposo nunca resuelve.
- **Fix:** (1) SVG inline propio para IG/FB. (2) pasar `className`/children directo al Trigger, o usar la prop `render={<Comp/>}` (patrón Base UI); Sheet del menú mobile controlado con `useState`. (3) verificar con **chrome-devtools** (`navigate` + `take_screenshot`) que captura sin esperar idle. Bonus: tras arreglar, **reiniciar el dev server** porque Turbopack cachea el error viejo. Detalle completo en engram `caballito/gotchas-stack`. Lección: con stack nuevo, LEER el componente generado antes de usar su API (no asumir Radix).

## 2026-06-16 — PM App: `MISSION_CONTROL_ROOT` mal resuelto (todo en 0)
- **Qué pasó:** La PM App levantaba bien pero mostraba TODO en cero (0 tareas, 0% avance, fases vacías). Los parsers devolvían `[]`.
- **Root cause:** En `apps/pm/src/lib/fs/paths.ts` el fallback resolvía la raíz con `path.resolve(cwd, "..")` (UN nivel), pero la app vive en `apps/pm` → la raíz está DOS niveles arriba. Buscaba los `.md` en `apps/tareas/...` (inexistente) → `fs.readFile` fallaba → `catch` → `[]`.
- **Fix:** Resolución robusta con búsqueda hacia arriba por el marcador `tareas/BACKLOG.md` (`findRoot()`), en vez de contar niveles a mano. Verificado vía endpoint temporal: root → `AGENBOT CAR V1`, `backlogExists=true`. Lección: no contar niveles relativos; buscar un marcador.

## 2026-06-16 — create-next-app: path con espacios + trae Next 16 (no 15)
- **Qué pasó:** `create-next-app apps/pm` desde la raíz → *"application path is not writable"*. Además `@latest` instaló **Next 16.2.9** (el stack decía Next 15).
- **Root cause:** create-next-app se marea con el espacio en `AGENBOT CAR V1`. Y `create-next-app@latest` ya scaffoldea Next 16 (breaking changes vs 15).
- **Fix:** Scaffoldear DESDE dentro de `apps/pm` con `.` como nombre. Para Next 16: leer los docs de la versión exacta en `node_modules/next/dist/docs`; Cache Components está OFF por default → usar `export const dynamic = "force-dynamic"` en páginas que leen filesystem/SQLite. (También: `--no-git` no evitó el `git init`; se removió el `.git` de `apps/pm` a mano.)

## 2026-06-16 — Workflow: agentes con `model:'sonnet'` fallan (minimax roto)
- **Qué pasó:** En el primer Workflow (review del CRM), los 5 agentes lanzados con `model:'sonnet'`
  murieron: *"There's an issue with the selected model (minimax/minimax-m2.7)"*. El de síntesis (`opus`) sí corrió.
- **Root cause:** La config de OpenRouter de Ignacio rotea el alias `sonnet` a `minimax/minimax-m2.7`,
  que está roto / sin acceso.
- **Fix / regla:** En Workflows/sub-agentes **omitir `model`** (hereda el del main loop) o usar `opus`.
  Documentado en `CLAUDE.md` §6 y `AGENTS.md`. Pendiente: revisar la config de OpenRouter para el setup de costos.

## 2026-06-16 — Supuesto falso corregido: stack del CRM viejo
- **Qué pasó:** Se afirmó que el CRM usaba zustand/shadcn/PWA (leído del `package.json` del ZIP).
- **Root cause:** Hay 3 copias del CRM y difieren. El review profundo leyó `america-crm-f869076`
  (`agentbot-crm-v2`), que NO tiene zustand/PWA. Ambas lecturas eran ciertas, sobre carpetas distintas.
- **Fix:** Verificado con Read directo. Documentado en `docs/referencia/america-cardozo-review.md` (nota de
  versiones) y `PENDIENTES.md` P-F. Lección: verificar SIEMPRE antes de afirmar; nombrar la fuente exacta.
