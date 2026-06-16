# Conectar el backend Supabase (AgentBot Cars)

Todo el código del front ya está listo para enchufar. Faltan 3 pasos (los hace Nacho / la próxima sesión con el MCP conectado).

## 1. Conectar el MCP del proyecto nuevo (cuenta nueva)
En una terminal regular:
```bash
claude mcp add --scope project --transport http supabase-agentbot "https://mcp.supabase.com/mcp?project_ref=wpbhctvpwemdmnneyfvu&features=storage%2Cbranching%2Cfunctions%2Cdevelopment%2Cdebugging%2Cdatabase%2Caccount%2Cdocs"
claude /mcp   # elegir supabase-agentbot → Authenticate con la cuenta nueva
```
El MCP personal (cuenta vieja) queda intacto. Reiniciar la sesión para ver las tools nuevas.

## 2. Variables de entorno
Crear `apps/web/.env.local` (NO se commitea):
```
NEXT_PUBLIC_SUPABASE_URL=https://wpbhctvpwemdmnneyfvu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<la anon / publishable key del proyecto>
```
La anon key se saca del dashboard (Settings → API) o con el MCP (`get_publishable_keys`).
⚠️ NUNCA poner el Personal Access Token (`sbp_...`) acá ni en el repo — es de administración, va solo en el MCP/CLI por OAuth. **Rotalo** (quedó en el chat).

## 3. Aplicar la migración y enchufar
- Aplicar `supabase/migrations/0001_init_catalogo.sql` (vía MCP `apply_migration` o el SQL editor).
- Cargar la agencia demo + los 14 vehículos (seed desde `src/data/`).
- Generar tipos: `supabase gen types typescript` → reemplaza `src/types/index.ts`.
- En las pages, cambiar los imports de `@/data/vehiculos` (mock) por `@/lib/supabase/queries` (DB) y volver async donde haga falta.

## Archivos ya listos
- `src/lib/supabase/client.ts` — cliente browser
- `src/lib/supabase/server.ts` — cliente server (cookies async, Next 16)
- `src/lib/supabase/queries.ts` — getVehiculosDB / getVehiculoBySlugDB / getDestacadosDB
- `supabase/migrations/0001_init_catalogo.sql` — schema multi-tenant + RLS (catálogo público de lectura)
