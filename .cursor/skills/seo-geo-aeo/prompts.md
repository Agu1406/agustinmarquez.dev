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

### Prompts GEO mensuales

```
Crea 20 prompts de cliente potencial de clases particulares de programación online en Madrid/España (descubrimiento, comparación, problema, marca). Los usaré en ChatGPT/Claude/Perplexity/Gemini para anotar menciones y citas.
```
