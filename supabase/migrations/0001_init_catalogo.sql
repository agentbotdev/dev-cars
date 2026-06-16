-- AgentBot Autos — Migración inicial (catálogo público, multi-tenant).
-- Schema derivado de docs/05-modelo-de-datos.md. Multi-tenant + RLS desde el día 1.
-- Aplicar en el proyecto AgentBot Cars (wpbhctvpwemdmnneyfvu) cuando el MCP esté conectado.

-- ========== AGENCIAS (tenant) ==========
create table if not exists public.agencias (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  nombre text not null,
  tagline text,
  logo_texto text,
  colores jsonb not null default '{}'::jsonb,
  whatsapp text not null,
  email text,
  direccion text,
  ciudad text,
  horario text,
  redes jsonb default '{}'::jsonb,
  financiacion jsonb default '[]'::jsonb,
  anios_experiencia int default 0,
  autos_vendidos int default 0,
  activo boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ========== PROFILES (usuarios, extiende auth.users) ==========
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  agencia_id uuid references public.agencias(id) on delete set null,
  nombre text,
  rol text not null default 'vendedor'
    check (rol in ('dueno','gerente_general','gerente_area','supervisor','vendedor','marketing')),
  supervisor_id uuid references public.profiles(id),
  avatar_url text,
  telefono text,
  activo boolean default true,
  created_at timestamptz default now()
);

-- ========== VEHICULOS ==========
create table if not exists public.vehiculos (
  id uuid primary key default gen_random_uuid(),
  agencia_id uuid not null references public.agencias(id) on delete cascade,
  slug text not null,
  marca text not null,
  modelo text not null,
  version text,
  anio int not null,
  tipo text not null,
  tipo_operacion text not null default 'venta',
  estado text not null default 'publicado',
  kilometraje int default 0,
  combustible text,
  caja text,
  traccion text,
  color text,
  puertas int,
  potencia_hp int,
  cilindrada text,
  precio numeric not null,
  moneda text not null default 'ARS',
  acepta_permuta boolean default false,
  precio_costo numeric, -- sensible: NUNCA exponer al público
  estado_general text,
  equipamiento jsonb default '{}'::jsonb,
  legal jsonb default '{}'::jsonb,
  destacado boolean default false,
  fotos jsonb default '[]'::jsonb,
  tour_360_url text,
  video_url text,
  descripcion text,
  ubicacion text,
  vistas int default 0,
  clics_whatsapp int default 0,
  publicado_web boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (agencia_id, slug)
);
create index if not exists idx_vehiculos_agencia on public.vehiculos(agencia_id);
create index if not exists idx_vehiculos_estado on public.vehiculos(estado) where publicado_web = true;

-- ========== FAVORITOS (web pública, sin login) ==========
create table if not exists public.favoritos (
  id uuid primary key default gen_random_uuid(),
  agencia_id uuid not null references public.agencias(id) on delete cascade,
  vehiculo_id uuid not null references public.vehiculos(id) on delete cascade,
  session_id text,
  created_at timestamptz default now()
);

-- ========== LEADS ==========
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  agencia_id uuid not null references public.agencias(id) on delete cascade,
  nombre text,
  telefono text,
  email text,
  fuente text,
  vehiculo_consulta_id uuid references public.vehiculos(id),
  presupuesto_max numeric,
  tipo_compra text,
  temperatura text default 'frio',
  notas text,
  created_at timestamptz default now()
);

-- ========== COTIZACIONES ==========
create table if not exists public.cotizaciones (
  id uuid primary key default gen_random_uuid(),
  agencia_id uuid not null references public.agencias(id) on delete cascade,
  vehiculo_id uuid references public.vehiculos(id) on delete set null,
  lead_id uuid references public.leads(id),
  modalidad text,
  anticipo numeric,
  monto_financiar numeric,
  cantidad_cuotas int,
  tasa numeric,
  monto_cuota numeric,
  total numeric,
  generada_por text default 'web',
  created_at timestamptz default now()
);

-- ========== RLS ==========
alter table public.agencias enable row level security;
alter table public.profiles enable row level security;
alter table public.vehiculos enable row level security;
alter table public.favoritos enable row level security;
alter table public.leads enable row level security;
alter table public.cotizaciones enable row level security;

-- Lectura pública del catálogo (web anónima): solo vehículos publicados.
create policy "catalogo publico" on public.vehiculos
  for select using (publicado_web = true and estado in ('publicado','reservado'));

-- Agencias: datos públicos legibles (branding) por la web.
create policy "agencias publicas" on public.agencias
  for select using (activo = true);

-- Favoritos / leads / cotizaciones: insert público (web anónima), sin lectura cruzada.
create policy "favoritos insert publico" on public.favoritos for insert with check (true);
create policy "leads insert publico" on public.leads for insert with check (true);
create policy "cotizaciones insert publico" on public.cotizaciones for insert with check (true);

-- Acceso autenticado por tenant (CRM): se afinará con el JWT claim agencia_id.
-- Ejemplo (activar cuando el Auth tenga el claim):
-- create policy "tenant vehiculos" on public.vehiculos for all
--   using (agencia_id = (auth.jwt() ->> 'agencia_id')::uuid);

-- Trigger updated_at
create or replace function public.touch_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;
create trigger trg_vehiculos_updated before update on public.vehiculos
  for each row execute function public.touch_updated_at();
create trigger trg_agencias_updated before update on public.agencias
  for each row execute function public.touch_updated_at();
