# Auditoría deslop

Fecha: 25 de diciembre de 2026. Precedencia: ley ES → `IGNORAR.md` / `DESIGN.md` → rules.

Leyenda: **cumple**, **parcial** (antes del arreglo), **aplicado** (se corrigió en esta pasada), **no aplica**.

## Veredicto por consejo

| # | Consejo | Veredicto | Notas |
|---|---|---|---|
| 1 | Sin badge de marketing sobre el H1 | cumple | Eyebrow solo meta de aula o siglas de animación |
| 2 | Sin cursiva de adorno | cumple | Sin `italic` en UI del sitio |
| 3 | Fuente de marca | cumple | Schibsted + JetBrains |
| 4 | H1 = oferta | aplicado | `/servicios` pasa de «Servicios» a «Diseño, web y clases en Madrid» |
| 5 | Tipo más grande | aplicado | Escala `--s-text-*` en `DESIGN.md` y `site.css` |
| 6 | Quitar crema | no aplica | Paleta de este `DESIGN.md` |
| 7 | Foto real grande | cumple | Hero, retrato, capturas de proyecto |
| 8 | CTA con verbo | aplicado | Pedir briefing, Reservar hora, Ver materias, Enviar un correo |
| 9 | Nav corta | no aplica | Nav de 5 en `design/ia/navigation.md` |
| 10 | Nombre visible | cumple | Sobre (`HOME_SOBRE`) y pie (`LEGAL.titular`) |
| 11 | Sin stats inventadas | cumple | No hay cifras de marketing |
| 12 | Sin tres cards gemelas | cumple | Catálogo `/clases` es rejilla de materias |
| 13 | Precios visibles | no aplica | `CONTEXT.md` §6 «No publicado». FAQ lo dice |
| 14 | Copy corto | aplicado | Hub, fichas, proyectos, leads de servicios y proceso |
| 15 | Reseñas reales | no aplica | No hay reseñas publicables. No se inventan |

## Rutas

### Portada `/`

| Consejo | Estado | Archivo |
|---|---|---|
| 1 eyebrow | cumple | `page.tsx` hero sin badge |
| 4 H1 | cumple | `HOME_SEO.h1` |
| 5 tipo | aplicado | tokens globales |
| 8 CTA | aplicado | `BRIEFING_PAGE.ctaAbrir` |
| 10 nombre | cumple | hero sin nombre, Sobre sí |
| 14 copy | aplicado | `HOME_SEO.lead`, `HOME_SERVICIOS`, `PROJECTS` |

### `/servicios`

| Consejo | Estado | Archivo |
|---|---|---|
| 4 H1 | aplicado | `SERVICIOS_PAGE.title` |
| 8 CTA | aplicado | briefing + «Reservar hora» |
| 14 lead | aplicado | `SERVICIOS_PAGE.lead` y catálogo apps/redes |

### `/proceso`

| Consejo | Estado | Archivo |
|---|---|---|
| 4 H1 | cumple | `HOME_PROCESO.title` ya es la oferta |
| 8 CTA | aplicado | Pedir briefing |
| 14 lead | aplicado | `HOME_PROCESO.lead` |

### `/briefing`

| Consejo | Estado | Archivo |
|---|---|---|
| 4 H1 | cumple | `BRIEFING_PAGE.title` |
| 8 CTA form | cumple | `BRIEFING_UI.btnEnviar` ya «Enviar briefing» |
| 7 foto | cumple | reusa foto de proceso (no se inventa stock) |

### `/contacto`

| Consejo | Estado | Archivo |
|---|---|---|
| 4 H1 | cumple | «Contacto» identifica la tarea de la URL |
| 8 CTA | aplicado | Pedir briefing |
| 14 lead | cumple | una frase + provincia |

### Hub `/clases`

| Consejo | Estado | Archivo |
|---|---|---|
| 4 H1 | cumple | `CLASES_HUB.title` |
| 8 CTA | cumple | «Ver materias» |
| 12 rejilla | cumple | no son cards de features |
| 13 precios | cumple | FAQ sin tarifa |
| 14 lead | aplicado | `CLASES_HUB.description` |

### Ficha `/clases/java` (y resto de fichas)

| Consejo | Estado | Archivo |
|---|---|---|
| 4 H1 | cumple | `claseSeoTitle` |
| 8 CTA | aplicado | «Reservar hora» en ficha y «Para quién» |
| 14 lead | aplicado | `CLASES[].descripcion` |

### `/clases/reservar`

| Consejo | Estado | Archivo |
|---|---|---|
| 4 H1 | cumple | «Reservar clase…» |
| 8 CTA | aplicado | «Ver materias» |

### Teoría, tests y exámenes

Higiene: eyebrow de aula permitido. Sin badge de marketing. Temario y enunciados no se reescriben.

### Legales `/aviso-legal`, `/privacidad`, `/cookies`, `/derechos`

H1, contraste y tokens. Texto legal denso no se recorta.

### Animación

Índice y ficha: eyebrow de siglas. `/animacion/.../linea-temporal` no se restyla.

## Fuera de alcance

Paleta nueva, nav de 3, tarifas inventadas, reseñas inventadas, PDFs de examen, TimelineJS.
