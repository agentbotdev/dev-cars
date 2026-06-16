"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SimFrame } from "./sim-frame";

const MSGS = [
  { from: "user", text: "Hola! ¿Tienen la Amarok 2021?" },
  { from: "bot", text: "¡Hola! 🚙 Sí, tenemos una Amarok V6 2021, 45.000 km. ¿Te paso ficha y precio?" },
  { from: "user", text: "Dale, y financiación en cuotas" },
  { from: "bot", text: "Te armo: 40% de anticipo + 24 cuotas. Te derivo con Sami que cierra los detalles 👇" },
] as const;

export function SimBotWhatsapp() {
  return (
    <SimFrame label="Bot WhatsApp · Conversación">
      <div className="mx-auto flex max-w-sm flex-col gap-2">
        {MSGS.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.3 }}
            className={cn(
              "max-w-[82%] rounded-2xl px-3 py-2 text-xs leading-snug",
              m.from === "user"
                ? "self-end rounded-br-sm bg-green/20 text-ink"
                : "glass self-start rounded-bl-sm text-ink-dim",
            )}
          >
            {m.text}
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: MSGS.length * 0.3 }}
          className="glass flex items-center gap-1 self-start rounded-2xl px-3 py-2.5"
        >
          {[0, 0.2, 0.4].map((d) => (
            <span
              key={d}
              className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-ink-faint"
              style={{ animationDelay: `${d}s` }}
            />
          ))}
        </motion.div>
      </div>
    </SimFrame>
  );
}
