# Contexto del negocio — agustinmarquez.dev

Datos reales del titular. Fuente de código: `frontend/app/lib/site.ts` (`SITE`, `LEGAL`, `CAL`). No inventar fuera de esta ficha.

---

## 1. Identidad

| Campo | Valor |
|-------|--------|
| Nombre comercial | Agustín Márquez |
| Nombre corto | Agustín |
| Tagline | Desarrollo web para negocios en Madrid |
| Descripción (SEO) | Portfolio y clases de programación online |
| Claim / frase hero | Diseño y programo sitios web para negocios locales en Madrid y Las Rozas |
| Locale | es_ES |
| Dominio | agustinmarquez.dev |
| URL | https://agustinmarquez.dev |

## 2. Contacto

| Campo | Valor |
|-------|--------|
| Teléfono (mostrar) | 691 64 36 61 |
| Teléfono (E.164 / tel:) | +34691643661 |
| Email | agustin6041@outlook.es |
| Reserva / cita (URL) | Primaria: `/clases/reservar` (embed). Fallback Cal.com: `https://cal.com/agu1406/clase` |
| WhatsApp | https://wa.me/34691643661 |
| LinkedIn | https://www.linkedin.com/in/agustin6041/ |
| GitHub | https://github.com/Agu1406 |

## 3. Dirección

| Campo | Valor |
|-------|--------|
| Ciudad | Las Rozas de Madrid |
| Región | Madrid |
| País | España |
| Domicilio (legal) | Las Rozas de Madrid, Madrid, España |

## 4. Horario

No publicado en la web (clases y encargos bajo cita / Cal.com).

## 5. Legal (LSSI)

| Campo | Valor |
|-------|--------|
| Titular | Agustín Antonio Marquéz Piña |
| NIF/CIF | 54951141R |
| Email | agustin6041@outlook.es |
| Domicilio | Las Rozas de Madrid, Madrid, España |
| Actividad | Diseño y desarrollo de sitios web y clases particulares de programación online |
| Última actualización legal | 30 de noviembre de 2026 |

## 6. Servicios / oferta (resumen)

| Nombre | Precio | Notas |
|--------|--------|-------|
| Sitios web para negocios locales | No publicado | Sin tarifas inventadas en la web |
| Clases particulares de programación online | Bajo reserva Cal.com | Hub `/clases` |

## 6b. SEO — intenciones por URL (SSoT)

Código espejo: `SEO_INTENTIONS` en `frontend/app/lib/seo.ts`. Herramientas: solo gratis (GSC, Bing, PSI, skill `seo-geo-aeo`). Sin doorways por ciudad ni fichas vacías como apuesta.

| URL | Intención primaria | Secundarias OK | No objetivo |
|-----|-------------------|----------------|-------------|
| `/` | Desarrollo web para negocios en Madrid | Sitios locales Madrid/Las Rozas; enlace a clases | «Desarrollo de software en Madrid» |
| `/clases` | Clases de programación online en Madrid | Particulares GS/uni/TFG; online España | Doorways por barrio |
| `/clases/java` | Clases particulares de Java online en Madrid | Profesor Java/programación; tests y modo examen; DAM/DAW/uni | Stuffing multi-ciudad; cert. Oracle como oferta |
| `/clases/python` | Clases particulares de Python online en Madrid | Profesor Python; tests y exámenes prácticos; ciclo/uni | Stuffing multi-ciudad; no sustituye a Java como punta de lanza |
| `/clases/c` | (secundaria con teoría) misma plantilla `claseSeoTitle` | Cuando el temario aporte SERP | Priorizar antes que Java |
| `/clases/{otra}` | Catálogo + ficha corta | Reserva | Apuesta SEO sin temario/test |
| `/clases/reservar` | Reservar clase de programación online en Madrid | Conversión Cal | Keywords de materia (van en ficha) |

**Punta de lanza clases:** Java (temario + tests + práctica). Python es la segunda ficha completa (apuntes, tests y exámenes). **Home:** webs; no diluir el H1. El CTA fuerte de portada y servicios es el briefing. Reservar clase queda en `/clases`. Medición: GSC queries reales a 2–4 semanas antes de subir otra materia de tier.

## 7. Navegación prevista

| Href | Etiqueta |
|------|----------|
| `/` | Inicio |
| `/#proyectos` | Proyectos |
| `/#servicios` | Servicios |
| `/#sobre` | Sobre |
| `/clases` | Clases |
| `/#contacto` | Contacto |

Detalle: `design/ia/navigation.md`.

## 8. Afirmaciones permitidas

| Afirmación | Fuente / prueba |
|------------|-----------------|
| Diseño y desarrollo de sitios web y clases particulares de programación online | `LEGAL.actividad` |
| Webs para negocios locales en Madrid y Las Rozas | Hero de portada |
| Cursó DAW, DAM e Ingeniería Industrial | `CLASES_HUB` en `clases.ts` |
| Clases particulares online desde Madrid | `CLASES_HUB` |
| Proyectos enlazados (Cerrajeros, Ikaro, Motorwears, Tejados) | `PROJECTS` + URLs públicas |

## 9. Medios

| Qué | Estado | Permisos |
|-----|--------|----------|
| Hero `HOME_HERO_IMAGE` → `/home/home.jpg` | Foto real (editor en modo oscuro); alt factual en `site.ts` | Uso en portfolio propio |
| Capturas `proyecto-*-shot.webp` | Capturas de portadas de clientes | Uso en portfolio propio |
| Hero Java `JAVA_HERO_IMAGE` → `/clases/java/hero-escritorio.jpg` | Foto escritorio con portátil/código | Ficha `/clases/java` |
| `HERO_IMAGES.clasesHub` / `claseFicha` → `/heroes/clases-hub.jpg` | Pexels (cottonbro) | Hub `/clases` y fichas ≠ Java |
| `HERO_IMAGES.proceso` → `/heroes/proceso.jpg` | Pexels (Fotios Photos) | `/proceso` |
| `HERO_IMAGES.contacto` / `reservar` → `/heroes/contacto.jpg` | Pexels (Fotios Photos) | `/contacto` y reservar (+ ok / no-disponible) |
| `JAVA_PARA_QUIEN_IMAGE` → `/clases/java/para-quien.jpg` | Pexels (Mikhail Nilov) | Franja «Para quién» Java |

## 10. Material de clases (repo)

| Qué | Dónde | Notas |
|-----|--------|--------|
| Trabajo docente Java (EV1–EV3) | `material/java/` | Misma jerarquía que ClasesParticulares; código + PDF de prácticas; sin zip/mp4 |
| Trabajo docente Python (EV1–EV3) | `material/python/` | RD 566/2024; espejo de carpetas con Java (EX1/EX2/EX3); sin zip/mp4 ni `__pycache__` |
| Trabajo docente C++ (EV1–EV4) | `material/cpp/` | Espejo Java/Python; STL / iostream; UAX en `madrid/`; sin zip/mp4 ni builds |
| Trabajo docente Procesamiento Paralelo (UNED / MPI) | `material/procesamientoparalelo/` | UT1–UT6; código C + PDF UNED; sin zip/mp4 |
| Apuntes Animación 3D (CFGS) | `material/animacion3d/` | PDFs y notas del ciclo. Sin ficha web todavía. Sin mp4 |
| Teoría publicada | `frontend/app/lib/teoria/temarios/{java,cpp,python,c}.ts` | java/cpp/python: destilado generado desde `material/`; regenerar con `material-to-teoria-{java,cpp,python}.mjs` |
| Tests | `frontend/app/lib/tests/{java,cpp,python,c,…}.ts` | `noindex` en `/clases/<slug>/test`; bancos propios |
| PDF de centros | Solo en `material/` | No se sirven en bloque en la web (copyright); uso aula |
| Remoto histórico | github.com/Agu1406/ClasesParticulares | Archivo; trabajo diario aquí |

Detalle: `material/README.md`.

## 11. Cal.com (reservas)

| Campo | Valor |
|-------|--------|
| Usuario | `agu1406` |
| Evento clases | slug `clase` (`CAL.eventTypeId` = 8317198) |
| Horario | schedule «Horas laborables» (`CAL.scheduleId` = 2775290): lun–vie y dom 10:00–14:00; sáb 10:00–19:00; overrides largos priorizan el aviso de días libres |
| Reserva en web | `/clases/reservar` (embed) |
| Aviso días libres | `DiasLibresAviso` + `lib/cal/diasLibres.ts`: horas = `/slots` libres; prioriza semana actual (lun–dom) por más huecos, luego horizonte 60 días; cache 15 min |
| Secret | `CAL_API_KEY` solo servidor: local → `frontend/.env.local`; producción → **Vercel → Settings → Environment Variables** (Production; Preview opcional) + **redeploy**. Plantilla `frontend/.env.example`. Sin clave en Vercel el booker sigue y el aviso de días libres es genérico |
