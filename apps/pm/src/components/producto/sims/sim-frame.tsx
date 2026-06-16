import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Marco tipo "ventana" donde vive cada simulación gráfica de una feature. */
export function SimFrame({
  label,
  children,
  className,
}: {
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("glass-2 overflow-hidden rounded-2xl", className)}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green/70" />
        {label && (
          <span className="ml-2 truncate text-[11px] text-ink-faint">{label}</span>
        )}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}
