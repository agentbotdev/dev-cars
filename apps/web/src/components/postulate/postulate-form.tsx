"use client";

import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { waLink } from "@/lib/whatsapp";
import { AGENCIA_DEMO } from "@/data/agencia";

export function PostulateForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg =
      `¡Hola ${AGENCIA_DEMO.nombre}! Quiero sumarme al equipo de ventas 🙋\n\n` +
      `*Nombre:* ${f.get("nombre")}\n` +
      `*Teléfono:* ${f.get("telefono")}\n` +
      `*Email:* ${f.get("email") || "-"}\n` +
      `*Experiencia:* ${f.get("experiencia")}\n\n` +
      `*Sobre mí:*\n${f.get("mensaje")}`;
    window.open(waLink(AGENCIA_DEMO.whatsapp, msg), "_blank", "noopener");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium">Nombre completo *</label>
          <Input id="nombre" name="nombre" required placeholder="Juan Pérez" />
        </div>
        <div>
          <label htmlFor="telefono" className="mb-1.5 block text-sm font-medium">Teléfono / WhatsApp *</label>
          <Input id="telefono" name="telefono" required placeholder="351 123 4567" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
          <Input id="email" name="email" type="email" placeholder="juan@email.com" />
        </div>
        <div>
          <label htmlFor="experiencia" className="mb-1.5 block text-sm font-medium">Experiencia en ventas *</label>
          <Input id="experiencia" name="experiencia" required placeholder="3 años en agencia de autos" />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="mensaje" className="mb-1.5 block text-sm font-medium">Contanos de vos *</label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={4}
          placeholder="Por qué querés sumarte, qué te diferencia como vendedor..."
          className="w-full rounded-lg border border-input bg-transparent p-3 text-sm outline-none transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 font-medium text-white transition hover:brightness-95 active:scale-[0.99] sm:w-auto"
      >
        <Send className="size-4" /> Enviar postulación por WhatsApp
      </button>
      <p className="mt-3 text-xs text-muted-foreground">
        Al enviar te abrimos WhatsApp con tu postulación cargada para que la
        confirmes. Sin vueltas.
      </p>
    </form>
  );
}
