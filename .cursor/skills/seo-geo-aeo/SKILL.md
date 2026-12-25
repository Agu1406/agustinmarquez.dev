---
name: seo-geo-aeo
description: Audita y mejora visibilidad en buscadores (SEO), respuestas de IA (GEO) y snippets/PAA (AEO) de agustinmarquez.dev. Usar en auditorías SEO/GEO, schema, llms.txt, copy on-page o keywords de clases en Madrid/España.
---

# SEO + GEO + AEO (agustinmarquez.dev)

Adaptado de [Mukiria/seo-geo-aeo](https://github.com/Mukiria/seo-geo-aeo). Precedencia: ley ES → `IGNORAR.md` / `DESIGN.md` → rules del repo → este skill.

## Este repo

- Stack: Next.js App Router bajo `frontend/`; RSC por defecto.
- SSoT SEO: `frontend/app/lib/seo.ts` (`SEO_INTENTIONS`, `HOME_SEO`, `RESERVA_SEO`), `clases.ts`, `site.ts` (`SITE`/`LEGAL`/`CAL`); narrativa en `CONTEXT.md` §6b.
- URLs clave: `/`, `/clases`, `/clases/java` (flagship), `/clases/{slug}`, `/clases/reservar`; legales estables.
- `noindex`: tests de clase, `/animacion`.
- Dos productos: webs locales (home) + clases online Madrid; punta de lanza clases = **Java**.
- Rule pasiva: `.cursor/rules/seo-geo.mdc`.
- Look: solo `DESIGN.md` / `--s-*`. Sin Lucide/shadcn/spam.
- **No** instalar packs SEO masivos del catálogo RankSpot; destilar aquí.

## Ground rules

1. Separar **observado** vs **inferido**. Citar archivos/URLs/herramientas usadas.
2. **No fabricar** rankings, tráfico, volúmenes ni Core Web Vitals.
3. **Sin garantías** de posición o cita en IA; habla de elegibilidad y claridad.
4. `llms.txt` = low-cost / **efecto no confirmado** por motores mayores.
5. Prioridad: indexabilidad → contenido/intención → mejoras (schema, llms.txt).
6. Prohibido: stuffing, doorway pages, reseñas falsas, stats inventadas, relleno IA masivo, links comprados. Solo reseñas o cifras reales con fuente.
7. Confirmar user-agents de bots IA en docs oficiales si la política de robots importa.

## Workflow (escalar al pedido)

- Pedido corto / una URL: fases 2 + 4; resumen 3 frases + top 5–8 hallazgos + checklist.
- Auditoría completa: fases 1→10 solo si el usuario lo pide.
- Solo copy/schema/llms.txt: fase 1 mínima + fase relevante.

### Fases

1. **Intake:** dominio, audiencia ES/Madrid, oferta (webs + clases), queries top, acceso GSC.
2. **Crawl/index:** HTML crudo (`curl`/view-source), robots, sitemap, canonical, status, soft 404. Este sitio es SSR/SSG: el HTML debe traer contenido.
3. **Rendimiento:** medir con PSI/CrUX; no estimar.
4. **On-page:** title ~50–60, description ~140–160, un H1, URL limpia, primer párrafo claro, alt factual, enlaces internos hub→ficha.
5. **Intención:** una intención primaria por URL; cluster `/clases` + fichas; E-E-A-T con titular real.
6. **Schema:** solo hechos visibles; helpers en `seo.ts`. FAQ solo si el HTML FAQ existe. Sin Offer/precio inventado.
7. **AEO:** respuesta primero bajo H2 pregunta; listas/tablas reales; FAQ visible.
8. **GEO:** pasajes citables; entidad clara (quién/qué/dónde); NAP; robots no bloquear recuperación sin decisión; `llms.txt` opcional.
9. **Off-page:** perfiles honestos (GSC, LinkedIn, GitHub); no redes de links.
10. **Medición:** GSC/Bing; prompts GEO manuales fijos; no inventar dashboards.

## Output de auditoría

1. Resumen (3–5 frases) + mayor bloqueo.
2. Qué se comprobó / qué no.
3. Tabla: Issue | Evidence | Impact | Fix.
4. Checklist priorizado.
5. Quick wins (<1 h).
6. Plan de medición (sin métricas falsas).

## Checklist Next.js (este repo)

Comprobar en auditorías técnicas (sin inventar CWV):

1. Metadata solo vía `buildPageMetadata` (title, description, canonical, OG).
2. Un `h1` por vista indexable; H2/H3 lógicos (sin keyword stuffing).
3. HTML con contenido en la respuesta (RSC/SSG); no soft 404.
4. `sitemap.ts` incluye rutas indexables; excluye tests y `/animacion`.
5. `robots.ts` allow general; disallow tests/animación; sitemap URL correcta.
6. JSON-LD solo helpers de `seo.ts` y hechos visibles (sin Offer/rating inventados).
7. FAQ: texto visible antes que Schema; respuesta en la primera frase.
8. Temas de teoría: description en una línea (`teoriaTemaSeoDescription`).
9. Enlazado: home ↔ `/clases` ↔ ficha flagship ↔ `/clases/reservar`.
10. `llms.txt` factual y alineado con `SEO_INTENTIONS` (efecto IA no confirmado).

## Prompt library

Prompts listos en [prompts.md](prompts.md). Cargar solo si el usuario pide plantillas.
