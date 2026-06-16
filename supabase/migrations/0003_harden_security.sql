-- AgentBot Autos — Hardening de seguridad (post-advisors). Aplicada vía MCP el 2026-06-16.
-- Versiona lo que se corrió en el proyecto AgentBot Cars (wpbhctvpwemdmnneyfvu).

-- 1. La guard de RLS (event trigger 'ensure_rls' -> public.rls_auto_enable, que auto-habilita
--    RLS en toda tabla nueva de public) NO debe estar expuesta en la API REST.
--    Revocar EXECUTE de los roles del API. No afecta al event trigger (no usa EXECUTE).
revoke all on function public.rls_auto_enable() from anon, authenticated, public;

-- 2. Fijar search_path del trigger updated_at (advisor 0011 function_search_path_mutable).
--    now() vive en pg_catalog (siempre implícito), con '' sigue funcionando.
alter function public.touch_updated_at() set search_path = '';

-- 3. REGLA DE ORO #1: precio_costo (costo real) NUNCA va al público.
--    OJO gotcha: un REVOKE SELECT(columna) NO alcanza si anon tiene SELECT a nivel tabla
--    (el grant de tabla lo pisa). Patrón correcto: revocar el SELECT de tabla y re-otorgar
--    SELECT explícito en TODAS las columnas MENOS precio_costo.
revoke select on public.vehiculos from anon;
grant select (
  id, agencia_id, slug, marca, modelo, version, anio, tipo, tipo_operacion, estado,
  kilometraje, combustible, caja, traccion, color, puertas, potencia_hp, cilindrada,
  precio, moneda, acepta_permuta, estado_general, equipamiento, legal, destacado,
  fotos, tour_360_url, video_url, descripcion, ubicacion, vistas, clics_whatsapp,
  publicado_web, created_at, updated_at
) on public.vehiculos to anon;
