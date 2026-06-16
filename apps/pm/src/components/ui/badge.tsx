import type { ReactNode } from "react";
import type { EstadoTarea } from "@/lib/data/types";
import { ESTADO_META } from "@/lib/estados";
import { cn } from "@/lib/utils";

export function StatusBadge({
  estado,
  className,
}: {
  estado: EstadoTarea;
  className?: string;
}) {
  const m = ESTADO_META[estado];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
        m.text,
        m.ring,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", m.dot)} />
      {m.label}
    </span>
  );
}

export function Pill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-ink-dim ring-1 ring-inset ring-white/10",
        className,
      )}
    >
      {children}
    </span>
  );
}
