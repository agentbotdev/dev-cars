import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16: las URLs LOCALES con query string deben habilitarse acá. /api/car-image
    // firma+proxea CarImages on-demand (query varía por auto). Omitir `search` permite
    // cualquier query; seguro porque el pathname queda fijo a nuestro proxy.
    localPatterns: [{ pathname: "/api/car-image" }],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.imagin.studio",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "carimagesapi.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
