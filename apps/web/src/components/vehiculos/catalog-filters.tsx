"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { label } from "@/lib/format";
import type { TipoVehiculo, Combustible } from "@/types";

const TIPOS: TipoVehiculo[] = ["sedan", "hatchback", "suv", "pickup", "coupe", "utilitario", "moto"];
const COMBUSTIBLES: Combustible[] = ["nafta", "diesel", "gnc", "hibrido", "electrico"];
const ORDENES = [
  { value: "destacados", label: "Destacados" },
  { value: "precio_asc", label: "Menor precio" },
  { value: "precio_desc", label: "Mayor precio" },
  { value: "anio_desc", label: "Más nuevos" },
  { value: "km_asc", label: "Menos km" },
];

export function CatalogFilters({ marcas }: { marcas: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function onSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get("q") as string;
    setParam("q", value?.trim() ?? "");
  }

  const hasFilters = ["q", "marca", "tipo", "combustible", "orden"].some((k) =>
    searchParams.get(k),
  );

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 sm:flex-row sm:flex-wrap sm:items-center">
      <form onSubmit={onSearch} className="flex flex-1 items-center gap-2 sm:min-w-56">
        <Search className="ml-1.5 size-4 shrink-0 text-muted-foreground" />
        <input
          name="q"
          type="search"
          defaultValue={searchParams.get("q") ?? ""}
          placeholder="Buscar marca o modelo..."
          className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </form>

      <Select value={searchParams.get("marca") ?? "all"} onValueChange={(v) => setParam("marca", String(v))}>
        <SelectTrigger className="h-9 w-full sm:w-40"><SelectValue>{(v) => (!v || v === "all" ? "Marca" : String(v))}</SelectValue></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas las marcas</SelectItem>
          {marcas.map((m) => (<SelectItem key={m} value={m}>{m}</SelectItem>))}
        </SelectContent>
      </Select>

      <Select value={searchParams.get("tipo") ?? "all"} onValueChange={(v) => setParam("tipo", String(v))}>
        <SelectTrigger className="h-9 w-full sm:w-36"><SelectValue>{(v) => (!v || v === "all" ? "Tipo" : label(String(v)))}</SelectValue></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos los tipos</SelectItem>
          {TIPOS.map((t) => (<SelectItem key={t} value={t}>{label(t)}</SelectItem>))}
        </SelectContent>
      </Select>

      <Select value={searchParams.get("combustible") ?? "all"} onValueChange={(v) => setParam("combustible", String(v))}>
        <SelectTrigger className="h-9 w-full sm:w-36"><SelectValue>{(v) => (!v || v === "all" ? "Combustible" : label(String(v)))}</SelectValue></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Combustible</SelectItem>
          {COMBUSTIBLES.map((c) => (<SelectItem key={c} value={c}>{label(c)}</SelectItem>))}
        </SelectContent>
      </Select>

      <Select value={searchParams.get("orden") ?? "destacados"} onValueChange={(v) => setParam("orden", String(v))}>
        <SelectTrigger className="h-9 w-full sm:w-40"><SelectValue>{(v) => ORDENES.find((o) => o.value === v)?.label ?? "Orden"}</SelectValue></SelectTrigger>
        <SelectContent>
          {ORDENES.map((o) => (<SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>))}
        </SelectContent>
      </Select>

      {hasFilters && (
        <button
          type="button"
          onClick={() => router.push(pathname, { scroll: false })}
          className="inline-flex h-9 items-center gap-1 rounded-lg px-3 text-sm text-muted-foreground hover:bg-secondary"
        >
          <X className="size-4" /> Limpiar
        </button>
      )}
    </div>
  );
}
