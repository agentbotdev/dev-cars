import { createClient } from "@/lib/supabase/server";
import { imaginFotos } from "@/lib/imagin";
import {
  getVehiculos as mockVehiculos,
  getVehiculoBySlug as mockBySlug,
  getDestacados as mockDestacados,
} from "@/data/vehiculos";
import type { Vehiculo } from "@/types";

// Columnas públicas EXPLÍCITAS: nunca `select("*")` para no exponer columnas sensibles
// (ej. precio_costo, que además tiene el SELECT revocado para `anon` a nivel DB).
// Defensa en profundidad: si alguien hiciera select("*") como anon, la DB lo rechaza.
const COLS_PUBLICAS =
  "id,slug,marca,modelo,version,anio,tipo,tipo_operacion,estado,kilometraje," +
  "combustible,caja,traccion,color,puertas,potencia_hp,cilindrada,precio,moneda," +
  "acepta_permuta,estado_general,equipamiento,legal,destacado,fotos,tour_360_url," +
  "video_url,descripcion,ubicacion";

// Catálogo: usa Supabase si hay env vars; si no (o si falla / está vacío), cae al mock.
// Así la web SIEMPRE muestra contenido mientras se carga el stock real.

function hasSupabase() {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

// Deriva las fotos del vehículo: respeta fotos reales subidas (Storage) si las hay;
// si no, las genera con CarImages. Si CarImages no está disponible, deja las que
// vinieran (fallback). Las fotos NO se guardan en la DB: se arman acá desde marca/modelo/año.
function conFotos(v: Vehiculo): Vehiculo {
  // Catálogo/ficha = imagin (decisión de Nacho: la watermark imagin le gusta más y las
  // fotos multi-ángulo le sirven). Sync, sin fetch → no bloquea el render.
  // Respeta fotos reales subidas a Storage si las hubiera.
  const tieneReales =
    Array.isArray(v.fotos) && v.fotos.some((f) => f.url?.includes("supabase"));
  if (tieneReales) return v;
  if (Array.isArray(v.fotos) && v.fotos.length) return v; // el mock ya trae imagin
  return { ...v, fotos: imaginFotos(v.marca, v.modelo, v.anio) };
}

function mapRow(r: Record<string, unknown>): Vehiculo {
  return r as unknown as Vehiculo;
}

export async function getVehiculos(): Promise<Vehiculo[]> {
  const base = await (async (): Promise<Vehiculo[]> => {
    if (!hasSupabase()) return mockVehiculos();
    try {
      const sb = await createClient();
      const { data, error } = await sb
        .from("vehiculos")
        .select(COLS_PUBLICAS)
        .eq("publicado_web", true)
        .neq("estado", "vendido")
        .order("destacado", { ascending: false });
      if (error || !data?.length) return mockVehiculos();
      return (data as unknown as Record<string, unknown>[]).map(mapRow);
    } catch {
      return mockVehiculos();
    }
  })();
  return base.map(conFotos);
}

export async function getVehiculoBySlug(slug: string): Promise<Vehiculo | undefined> {
  const base = await (async (): Promise<Vehiculo | undefined> => {
    if (!hasSupabase()) return mockBySlug(slug);
    try {
      const sb = await createClient();
      const { data } = await sb
        .from("vehiculos")
        .select(COLS_PUBLICAS)
        .eq("slug", slug)
        .maybeSingle();
      return data ? mapRow(data as unknown as Record<string, unknown>) : mockBySlug(slug);
    } catch {
      return mockBySlug(slug);
    }
  })();
  return base ? conFotos(base) : undefined;
}

export async function getDestacados(): Promise<Vehiculo[]> {
  const base = await (async (): Promise<Vehiculo[]> => {
    if (!hasSupabase()) return mockDestacados();
    try {
      const sb = await createClient();
      const { data, error } = await sb
        .from("vehiculos")
        .select(COLS_PUBLICAS)
        .eq("destacado", true)
        .eq("estado", "publicado");
      if (error || !data?.length) return mockDestacados();
      return (data as unknown as Record<string, unknown>[]).map(mapRow);
    } catch {
      return mockDestacados();
    }
  })();
  return base.map(conFotos);
}
