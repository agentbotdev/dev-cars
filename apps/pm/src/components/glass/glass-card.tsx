"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Tilt 3D + spotlight que siguen el cursor. */
  tilt?: boolean;
  /** Variante más opaca/destacada. */
  strong?: boolean;
}

/**
 * Card glassmorphic iOS con tilt 3D y spotlight que siguen el mouse.
 * El highlight superior y el blur los aporta la clase .glass (globals.css).
 */
export function GlassCard({
  children,
  className,
  tilt = false,
  strong = false,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), {
    stiffness: 160,
    damping: 18,
  });

  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${glowX} ${glowY}, rgba(255,255,255,0.10), transparent 60%)`;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        tilt
          ? { rotateX, rotateY, transformPerspective: 1000 }
          : undefined
      }
      className={cn(
        "glass glass-hover relative overflow-hidden rounded-[var(--radius-xl2)]",
        strong && "glass-2",
        className,
      )}
    >
      {tilt && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
      )}
      <div className="relative">{children}</div>
    </motion.div>
  );
}
