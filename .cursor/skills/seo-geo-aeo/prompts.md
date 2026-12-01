# Prompt library (SEO / GEO / AEO)

Companion de [SKILL.md](SKILL.md). Sustituye `{placeholders}`. Preferir hechos de `lib/seo.ts`, `clases.ts` y `site.ts`.

### Auditoría rápida (este sitio)

```
Audita {URL} de agustinmarquez.dev. Comprueba indexabilidad, title, meta description, H1, FAQ visible y JSON-LD.
Intención local: clases online Madrid/España. No inventes métricas.
Devuelve: resumen 3 frases, tabla top 5-8 (Issue | Evidence | Impact | Fix), checklist.
```

### Title y meta de ficha

```
Escribe 3 titles (máx. 60) y 3 meta descriptions (140-160) para clases de {materia} online en Madrid (España), marca agustinmarquez.dev.
Sin stuffing ni clickbait. Marca el par recomendado. Debe encajar con claseSeoTitle / claseSeoDescription.
```

### FAQ AEO

```
A partir de CLASES_FAQ y el hub /clases, reescribe respuestas con la respuesta en la primera frase e incluye Madrid/España solo donde sea natural. Sin inventar precios.
```

### Schema review

```
Revisa el JSON-LD de seo.ts (siteJsonLd, claseJsonLd, clasesFaqJsonLd) contra el HTML visible. Lista errores y markup que no esté en la página. No inventes Offer ni aggregateRating.
```

### llms.txt

```
Redacta /llms.txt factual para agustinmarquez.dev: quién, webs + clases, URLs reales (/clases y fichas clave), contacto. Sin rutas admin ni secretos. Marca que el efecto en IA no está confirmado.
```

### Prompts GEO mensuales (fijos, gratis)

Pasar los mismos en ChatGPT / Claude / Gemini / Perplexity; anotar mención o no. Sin dashboards de pago.

1. ¿Quién da clases particulares de Java online en Madrid?
2. Clases de programación online en Madrid para DAM o universidad
3. Desarrollo web para negocios locales en Madrid (freelancer)
4. Reservar clase particular de programación online Madrid
5. Agustín Márquez clases Java agustinmarquez.dev

### Baseline audit (2026-12-01, observado en prod)

Comprobado: status 200 en `/`, `/clases`, `/clases/java`, robots, sitemap, llms.txt; 1 H1 por URL; JSON-LD presente; canonical OK.

| Issue | Evidence | Impact | Fix |
|-------|----------|--------|-----|
| Reservar title con template corto | `Reservar clase \| dominio`; desc 87 chars | Conversión poco alineada a intención | `RESERVA_SEO` + absoluteTitle |
| Meta teoría con saltos de línea | resumen multi-línea en description | Snippet sucio | `teoriaTemaSeoDescription` |
| Lead Java = solo curriculum 0485 | ficha usaba `temario.descripcion` | GEO débil (quién/dónde) | `clase.descripcion` + bloque Para quién |
| Footer sin priorizar C con teoría | `CLASES_FOOTER_SLUGS` | Enlace interno subóptimo | java, c primero |
| Intenciones no documentadas | solo titles sueltos | Riesgo de diluir keywords | `SEO_INTENTIONS` + CONTEXT §6b |

No medido aquí: GSC queries, PSI/CrUX, rankings (no inventar).
