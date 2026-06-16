import { NextRequest, NextResponse } from "next/server";
import { carImageUrl } from "@/lib/carimages";

// Proxy de imagen CarImages: firma la URL on-demand (al cargar la imagen) y
// devuelve los bytes. CLAVE de performance: las páginas (catálogo/ficha/home) NO
// esperan N fetches firmados en el render del Server Component → TTFB rápido.
// La firma de CarImages vence ~6h; acá se regenera por request y se cachea.
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const make = sp.get("make") ?? "";
  const model = sp.get("model") ?? "";
  const year = Number(sp.get("year")) || 0;
  const width = Number(sp.get("w")) || 1200;

  if (!make || !model) return new NextResponse(null, { status: 400 });

  const signed = await carImageUrl(make, model, year, width);
  if (!signed) return new NextResponse(null, { status: 404 });

  const upstream = await fetch(signed, { next: { revalidate: 3600 } });
  if (!upstream.ok || !upstream.body) return new NextResponse(null, { status: 502 });

  return new NextResponse(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "image/webp",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
