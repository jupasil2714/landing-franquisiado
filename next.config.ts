import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Permite servir imágenes SVG locales (ej. /images/kreko-blog-modelo.svg).
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
