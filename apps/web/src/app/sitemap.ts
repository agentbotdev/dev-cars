import type { MetadataRoute } from "next";
import { VEHICULOS_DEMO } from "@/data/vehiculos";

const BASE = "https://nomada-autos.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const estaticas: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/catalogo`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/cotizador`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/postulate`, changeFrequency: "monthly", priority: 0.5 },
  ];
  const vehiculos: MetadataRoute.Sitemap = VEHICULOS_DEMO.map((v) => ({
    url: `${BASE}/vehiculo/${v.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));
  return [...estaticas, ...vehiculos];
}
