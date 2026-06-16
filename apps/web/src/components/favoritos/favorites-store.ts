"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

// Favoritos del cliente SIN login (persistidos en localStorage por sesión).
// Mapea la tabla `favoritos` (doc 05) — cuando haya backend, se sincroniza por
// session_id. Al consultar, se mandan TODOS a WhatsApp con contexto.

interface FavoritesState {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id)
            ? s.ids.filter((x) => x !== id)
            : [...s.ids, id],
        })),
      remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
      clear: () => set({ ids: [] }),
    }),
    { name: "nomada-favoritos" },
  ),
);

/** Evita hydration mismatch: el estado persistido recién está tras montar. */
import { useEffect, useState } from "react";
export function useHydratedFavorites() {
  const ids = useFavorites((s) => s.ids);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return { ids: hydrated ? ids : [], hydrated };
}
