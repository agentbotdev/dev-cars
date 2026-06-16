import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsappFloat } from "@/components/whatsapp/whatsapp-float";
import { brandStyle } from "@/lib/brand";
import { AGENCIA_DEMO } from "@/data/agencia";

const geistSans = Geist({ variable: "--font-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });
const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nomada-autos.com"),
  title: {
    default: `${AGENCIA_DEMO.nombre} — Usados, 0km y motos en ${AGENCIA_DEMO.ciudad}`,
    template: `%s · ${AGENCIA_DEMO.nombre}`,
  },
  description:
    "Comprá tu próximo auto con confianza: usados certificados, 0km y motos. Garantía real, inspección y financiación. Consultá por WhatsApp en segundos.",
  keywords: ["autos usados", "0km", "motos", "concesionaria", "Córdoba", "financiación", "permuta"],
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: AGENCIA_DEMO.nombre,
    title: `${AGENCIA_DEMO.nombre} — ${AGENCIA_DEMO.tagline}`,
    description:
      "Usados certificados, 0km y motos con garantía real y financiación. Encontrá tu próximo auto.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col" style={brandStyle(AGENCIA_DEMO)}>
        <LenisProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <WhatsappFloat />
        </LenisProvider>
      </body>
    </html>
  );
}
