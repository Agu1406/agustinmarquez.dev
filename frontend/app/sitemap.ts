import type { MetadataRoute } from "next";
import { CLASES } from "./lib/clases";
import { SITE } from "./lib/site";
import { allTemaParams } from "./lib/teoria";

/**
 * Rutas indexables. Excluye animacion, tests de clase y el indice de teoria
 * (ese indice redirige a la ficha).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = SITE.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/servicios",
    "/proceso",
    "/briefing",
    "/clases",
    "/clases/reservar",
    "/contacto",
    "/aviso-legal",
    "/privacidad",
    "/derechos",
    "/cookies",
  ].map((path) => ({
    url: path === "" ? base : `${base}${path}`,
    lastModified: now,
    changeFrequency:
      path === "" ||
      path === "/servicios" ||
      path === "/proceso" ||
      path === "/briefing" ||
      path === "/clases" ||
      path === "/clases/reservar" ||
      path === "/contacto"
        ? "weekly"
        : "monthly",
    priority:
      path === ""
        ? 1
        : path === "/clases"
          ? 0.9
          : path === "/servicios" ||
              path === "/clases/reservar" ||
              path === "/proceso" ||
              path === "/briefing" ||
              path === "/contacto"
            ? 0.85
            : 0.3,
  }));

  const claseRoutes: MetadataRoute.Sitemap = CLASES.map((clase) => ({
    url: `${base}/clases/${clase.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const temaRoutes: MetadataRoute.Sitemap = allTemaParams().map(
    ({ asignatura, tema }) => ({
      url: `${base}/clases/${asignatura}/teoria/${tema}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    }),
  );

  return [...staticRoutes, ...claseRoutes, ...temaRoutes];
}
