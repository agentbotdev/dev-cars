import { createClient } from "@/lib/supabase/server";
import type { Vehiculo } from "@/types";

// Queries del catálogo público. LISTAS para reemplazar los mocks de @/data/vehiculos
// cuando el proyecto Supabase esté conectado (env vars seteadas).
// Tras conectar: correr `supabase gen types` y tipar el cliente para borrar los `as`.

export async function getVehiculosDB(): Promise<Vehiculo[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("vehiculos")
    .select("*")
    .eq("publicado_web", true)
    .neq("estado", "vendido")
    .order("destacado", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as Vehiculo[];
}

export async function getVehiculoBySlugDB(slug: string): Promise<Vehiculo | undefined> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("vehiculos")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return (data as unknown as Vehiculo) ?? undefined;
}

export async function getDestacadosDB(): Promise<Vehiculo[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("vehiculos")
    .select("*")
    .eq("destacado", true)
    .eq("estado", "publicado");
  return (data ?? []) as unknown as Vehiculo[];
}
