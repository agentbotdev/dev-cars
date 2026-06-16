"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  Car,
  GitBranch,
  LayoutDashboard,
  ListChecks,
  ScrollText,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  hint: string;
}

const NAV: NavItem[] = [
  { href: "/", label: "Overview", icon: LayoutDashboard, hint: "Estado general" },
  { href: "/producto", label: "Producto", icon: Boxes, hint: "Mapa del producto" },
  { href: "/tareas", label: "Tareas", icon: ListChecks, hint: "Kanban" },
  { href: "/roadmap", label: "Roadmap", icon: GitBranch, hint: "Hitos y sprints" },
  { href: "/objetivos", label: "Objetivos", icon: Target, hint: "KPIs y metas" },
  { href: "/bitacora", label: "Bitácora", icon: ScrollText, hint: "Historial" },
  { href: "/memoria", label: "Memoria", icon: Sparkles, hint: "Engram" },
];

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function Brand() {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue via-indigo to-purple shadow-[0_8px_24px_-6px_rgba(94,92,230,0.7)]">
        <Car className="h-6 w-6 text-white" strokeWidth={2.2} />
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-semibold tracking-tight text-ink">
          AgentBot Autos
        </span>
        <span className="block text-[11px] font-medium tracking-wide text-ink-faint uppercase">
          Mission Control
        </span>
      </span>
    </Link>
  );
}

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors",
        active ? "text-ink" : "text-ink-dim hover:text-ink",
      )}
    >
      {active && (
        <motion.span
          layoutId="nav-active"
          className="glass absolute inset-0 rounded-2xl"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
      <Icon
        className={cn(
          "relative z-10 h-[18px] w-[18px] transition-colors",
          active ? "text-blue" : "text-ink-faint group-hover:text-ink-dim",
        )}
        strokeWidth={2.1}
      />
      <span className="relative z-10">{item.label}</span>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar — desktop */}
      <aside className="sticky top-0 hidden h-screen w-[270px] shrink-0 flex-col gap-8 border-r border-white/5 px-5 py-7 lg:flex">
        <Brand />
        <nav className="flex flex-col gap-1.5">
          {NAV.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              active={isActive(pathname, item.href)}
            />
          ))}
        </nav>
        <div className="mt-auto">
          <div className="glass rounded-2xl px-4 py-3.5">
            <p className="text-[11px] leading-relaxed text-ink-dim">
              Espejo vivo del proyecto. Los datos se leen de los{" "}
              <span className="text-ink">.md</span> del mission control.
            </p>
          </div>
        </div>
      </aside>

      {/* Topbar — mobile */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass sticky top-0 z-30 flex flex-col gap-3 border-b border-white/5 px-4 py-3 lg:hidden">
          <Brand />
          <nav className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors",
                    active
                      ? "bg-white/10 text-ink ring-white/15"
                      : "text-ink-dim ring-transparent hover:text-ink",
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.1} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 lg:px-10"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
