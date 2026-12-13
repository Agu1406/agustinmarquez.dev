import type { NextConfig } from "next";
import { PROJECTS } from "./app/lib/site";

const ikaro = PROJECTS.find((project) => project.name === "Ikaro Men's Barber");

if (!ikaro) {
  throw new Error(
    "Falta Ikaro Men's Barber en frontend/app/lib/site.ts. La redirección de /demo/barber-shop no tiene destino."
  );
}

/** CSP alineada al informe de auditoría + Cal.com embed + Next. */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://app.cal.com https://cal.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://app.cal.com https://cal.com",
  "font-src 'self' data:",
  "connect-src 'self' https://api.cal.com https://app.cal.com https://cal.com",
  "frame-src https://app.cal.com https://cal.com",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/animacion/diseno-modelado",
        destination: "/animacion/diseno-dibujo-modelado",
        permanent: true,
      },
      {
        source: "/animacion/fundamentos-diseno",
        destination: "/animacion/fundamentos-diseno-jugabilidad",
        permanent: true,
      },
      {
        source: "/animacion/proyectos-multimedia",
        destination: "/animacion/realizacion-proyectos-multimedia",
        permanent: true,
      },
      {
        source: "/demo/barber-shop",
        destination: ikaro.url,
        permanent: true,
      },
      {
        source: "/demo/barber-shop/:path*",
        destination: ikaro.url,
        permanent: true,
      },
      {
        source: "/demo/language-portal",
        destination: "/",
        permanent: true,
      },
      {
        source: "/demo/language-portal/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/demo",
        destination: "/",
        permanent: true,
      },
      {
        source: "/clases/algebra",
        destination: "/clases",
        permanent: true,
      },
      {
        source: "/clases/calculo",
        destination: "/clases",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
