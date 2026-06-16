"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useFavorites } from "./favorites-store";
import { cn } from "@/lib/utils";

// Botón corazón para guardar/quitar un vehículo de favoritos.
// preventDefault para funcionar dentro de cards que son <Link>.

interface FavoriteButtonProps {
  vehiculoId: string;
  className?: string;
  variant?: "floating" | "inline";
}

export function FavoriteButton({
  vehiculoId,
  className,
  variant = "floating",
}: FavoriteButtonProps) {
  const toggle = useFavorites((s) => s.toggle);
  const ids = useFavorites((s) => s.ids);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const active = mounted && ids.includes(vehiculoId);

  return (
    <button
      type="button"
      aria-label={active ? "Quitar de favoritos" : "Guardar en favoritos"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(vehiculoId);
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-all active:scale-90",
        variant === "floating" &&
          "size-9 bg-white/90 text-foreground shadow-sm backdrop-blur hover:bg-white",
        variant === "inline" && "size-10 border border-border hover:bg-secondary",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-5 transition-colors",
          active ? "fill-red-500 text-red-500" : "text-foreground/70",
        )}
      />
    </button>
  );
}
