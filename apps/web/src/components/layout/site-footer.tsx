import Link from "next/link";
import { MapPin, Clock, Mail } from "lucide-react";
import { AGENCIA_DEMO } from "@/data/agencia";

// lucide-react removió los íconos de marca (Instagram/Facebook). Usamos SVG inline.
function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function SiteFooter() {
  const a = AGENCIA_DEMO;
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <p className="text-xl font-semibold font-heading">
            {a.logoTexto}
            <span className="text-brand">.</span>
          </p>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            {a.tagline} Hace {a.anios_experiencia} años acompañamos a familias a
            encontrar su próximo auto, con transparencia y garantía real.
          </p>
          <div className="mt-5 flex gap-3">
            {a.redes.instagram && (
              <a
                href={a.redes.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border hover:bg-background"
              >
                <InstagramGlyph className="size-4" />
              </a>
            )}
            {a.redes.facebook && (
              <a
                href={a.redes.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border hover:bg-background"
              >
                <FacebookGlyph className="size-4" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium">Navegá</h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
            <li><Link href="/catalogo" className="hover:text-foreground">Catálogo</Link></li>
            <li><Link href="/cotizador" className="hover:text-foreground">Cotizador</Link></li>
            <li><Link href="/#proceso" className="hover:text-foreground">Cómo trabajamos</Link></li>
            <li><Link href="/postulate" className="hover:text-foreground">Sumate al equipo</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium">Contacto</h3>
          <ul className="mt-3 flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>{a.direccion}, {a.ciudad}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 size-4 shrink-0" />
              <span>{a.horario}</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0" />
              <a href={`mailto:${a.email}`} className="hover:text-foreground">{a.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {a.nombre}. Todos los derechos reservados.</p>
          <p>Hecho con AgentBot Autos · Precios y cuotas son referenciales.</p>
        </div>
      </div>
    </footer>
  );
}
