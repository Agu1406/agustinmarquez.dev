import type { MetadataRoute } from "next";
import { SITE } from "./lib/site";

/**
 * Rastreo abierto para buscadores y bots de recuperación de IA.
 * Tests y animación siguen disallow. Nombres de bots: confirmar en docs
 * oficiales si se cambia la política (ver skill seo-geo-aeo).
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/animacion", "/animacion/", "/*/test", "/*/test/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow,
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow,
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow,
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
        disallow,
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow,
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow,
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
