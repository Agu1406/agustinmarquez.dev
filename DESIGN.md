# DESIGN.md

Reglas visuales, de código, legales y de copy para este sitio. Si una decisión choca con este archivo, gana este archivo.

Las reglas de proceso, legal y anti-slop viven también en `IGNORAR.md` y `.cursor/rules/`. **El look (colores, tipografía, movimiento) lo define solo este `DESIGN.md`:** no reutilizar paleta ni fuentes de otro cliente o repo.

La web vive en `frontend/app/(site)/` y usa el tema `.site-theme` (`site.css`). Las webs de clientes publicadas viven en su propio repositorio y aquí solo se enlazan.

## Idea

Portfolio y clases particulares en **modo oscuro fijo** (sin toggle claro/oscuro): OLED-friendly, fintech/productividad, contraste alto. Superficies `#0b0d10` / `#14181f`, texto claro, acento azul frío. Nada de cartel Marvel, rojo de marca anterior, morado de plantilla ni dark de bajo contraste. Nada que parezca plantilla ni web hecha con un prompt.

## Color (sitio) — solo oscuro

`color-scheme: dark`. No hay `prefers-color-scheme` que cambie la UI. Sin interruptor de tema.

| Token | Valor | Uso |
|---|---|---|
| `--s-bg` | `#0b0d10` | Fondo de página |
| `--s-surface` | `#14181f` | Franjas alternas, cabecera, pie, paneles |
| `--s-text` | `#e8eaed` | Texto principal (AA sobre bg/surface) |
| `--s-muted` | `#9aa3b2` | Secundario (AA sobre bg) |
| `--s-accent` | `#5b8cff` | Enlaces al pasar, botones, foco |
| `--s-accent-hover` | `#7aa3ff` | Hover de botones (texto sobre acento: oscuro `#0b0d10`) |
| `--s-line` | `#2a3140` | Filetes |
| `--s-ko` | `#f07178` | Error / fallo en tests; título `.s-aviso--error` |
| `--s-ok` | `#7fd99a` | Acierto en tests; título `.s-aviso--ok` |
| `--s-warn` | `#e0a15a` | Aviso / precaución; título `.s-aviso--warn` |
| `--s-hero-veil` | `rgba(0, 0, 0, 0.6)` | Velo sobre foto del hero en móvil (texto/CTAs encima) |
| `--s-logo-well` | `#e8eaed` | Fondo de cajas de logo (marcas legibles) |
| `--s-panel-gutter` | `1px` | Separación entre franjas |

Sin degradados de adorno. Sin sombras difusas de plantilla. Sin orbes. Sin neón.

## Tipografía

- Sitio: Schibsted Grotesk (`--font-schibsted`).
- Código, índices, cronómetro, slugs: JetBrains Mono (`--font-jetbrains`).
- No Inter. No Geist. No Space Grotesk. No Instrument Serif. Sin cursiva de adorno en titulares.

## Composición

- Un `h1` por página. Titular con peso, párrafo corto, luego contenido.
- Cabecera sticky sobre `--s-surface`: dominio + nav en texto (no chips de color). Móvil: un botón hamburguesa 44×44 (SVG propio) con `aria-label` / texto sr-only «Menú» / «Cerrar menú»; no Lucide ni icono sin nombre accesible.
- Pie sobre `--s-surface`, enlaces claros, NAP breve.
- **Portada / hub `/clases`:** franjas full-bleed que alternan `--s-bg` y `--s-surface`. Split texto|imagen o texto|logo. Sin tarjetas en el primer viewport.
- **Hero portada móvil (&lt;768px):** imagen a sangre (`HOME_HERO_IMAGE`), texto y CTAs encima, velo `--s-hero-veil`; `min-height` hasta la sticky (~104 px). Desktop: split con corte diagonal.
- En portada el nombre/dominio es señal hero: no lo tape el titular.
- Botón primario (`.s-btn`): fondo `--s-accent`, texto `#0b0d10`, borde `--s-line`. Hover: `--s-accent-hover`.
- Botón secundario (`.s-btn-secondary`): fondo transparente, texto `--s-text`, borde `--s-line`. Hover: fondo `--s-surface` (en franja dark, `--s-bg`).
- Callouts (`.s-aviso`): borde `--s-line`, no borde de color; semántica solo en el título mono (default/`--info` → `--s-accent`; `--warn` → `--s-warn`; `--error` → `--s-ko`; `--ok` → `--s-ok`).
- Radio de borde: 4 px. Objetivos táctiles de 44 px. Foco: outline `--s-accent`.
- Sin tarjetas con borde de color. Sin tres cajas con icono en fila. Sin bento. Sin badge sobre el titular.
- Iconos: solo si hacen falta, SVG propio. No Lucide. No emojis.
- `prefers-reduced-motion`: anula movimiento. GSAP solo en portada si se mantiene; sin JS o con reduced-motion, estático. No Three.js ni Lottie ni Lenis.

## CTAs móviles (estándar)

Patrón compartido entre webs (mismas medidas que Cerrajería/Getafe). Aquí el primario es **Reservar** (`/clases/reservar`) y el secundario **WhatsApp**.

1. Cabecera móvil: solo hamburguesa accesible (borde, 44 px). WhatsApp no va en la cabecera (está en la sticky). El drawer solo lista navegación; no duplica los CTAs.
2. Barra inferior 50/50 (`.s-sticky-cta`): primario + secundario. Siempre visible en móvil desde el primer pintado. Oculta desde **640 px**. Altura de barra ~**104 px**, botones en columna con icono SVG **32 px** + label **16 px** / weight **700**, `min-height` del botón ~**5.5 rem**, gap fino entre mitades. Colores de **esta** paleta (`--s-accent` / superficie).
3. Sin FABs circulares. Reservar / WhatsApp usable sin depender de un FAB. Sin Booksy ni «Llamar» de barbería.

## Marca y favicon (proceso estándar, estilo de esta web)

1. Colores de **esta** paleta: fondo `--s-bg` + acento `--s-accent`.
2. Monograma «A» en SVG 64×64 → `frontend/public/favicon.svg`.
3. Enlazar en el layout (`rel="icon" type="image/svg+xml"`).
4. Cabecera: tipografía de marca ± SVG. No Lucide ni emoji como logo.
5. No copiar monograma ni paleta de otro cliente (p. ej. la «I» de Ikaro).

## Imágenes de la portada (proyectos)

Cada proyecto en `PROJECTS` usa una captura del viewport de su URL principal (`frontend/public/home/proyecto-*-shot.webp`). El `alt` indica que es captura de esa portada. Regenerar con `node scripts/capture-project-homes.mjs` desde `frontend/`. El hero del portfolio (`HOME_HERO_IMAGE`, p. ej. `home/home.jpg`) es foto real; el `alt` es factual, no stock ni foto de IA.

## Covers del hub `/clases` (logos / marcas)

En `frontend/public/clases/covers/<slug>.svg`. Campo `image` en `CLASES` (`kind: "logo" | "type"`). Uso **informativo**; **no** endorsement. Caja con fondo `--s-logo-well` para que las marcas se lean. Pie de `/clases` con atribución. Fuentes: Simple Icons (CC0 datos de icono; marcas de sus titulares) o marca tipográfica propia.

## Código

SOLID, DRY, Singleton (solo donde haga falta una instancia) y CRUD con D = inactivar. Fuente de verdad: `clases.ts`, `tests/`, `teoria/`, `site.ts` (`LEGAL`, `CAL`).

## Prohibido (patrones de web hecha con IA)

Degradados de adorno (también en texto), glassmorphism, liquid glass, sombras difusas, emojis, iconos genéricos en cajas, bento, badges sobre el titular, haz de luz al cursor, orbes, rejillas de puntos, destellos, grano sobre degradado, Inter / Geist / Space Grotesk, shadcn sin tocar, tres tarjetas de features, tres tarifas, viñetas con check, terminal de adorno, morado con negro de plantilla, neón, pasteles, arcoíris, testimonios falsos, cartel Marvel / Ben-Day / bocadillos.

**Autorizado:** UI **solo oscura** con contraste AA (esto no es «modo oscuro de bajo contraste»). Logos de lenguajes solo en `/clases`.

**Excepción:** `/animacion/.../linea-temporal` (noindex) usa TimelineJS (Knight Lab) con UI clara de terceros. No restylar el vendor ni inventar tokens paralelos; el resto del sitio sigue dark-only `--s-*`.

Una web de cliente publicada no se copia aquí: se enlaza.

## Legal (para no pintar una app que acabe en líos)

Aviso legal, privacidad, cookies y `/derechos` ya existen. Datos en `LEGAL` (`frontend/app/lib/site.ts`). Cal.com solo bajo clic en `ReservaClase`; plazos en `RETENTION`.

## Clases: mapa de URLs

Hub `/clases`. Ficha `/clases/<slug>`. Teoría `/clases/<slug>/teoria/<tema>`. Test `/clases/<slug>/test` (`noindex`). Catálogo en `clases.ts`. Reserva con `CAL` en `site.ts`.

Fuente de aula: `material/<lang>/` (Java en oleada 1). La web publica destilados en `lib/teoria` y `lib/tests`, no el árbol IDE ni PDF de centros en `/public`.

## Tests

Tipo, modo examen/ayuda, orden, cronómetro opcional. PDF de simulacro en `public/clases/<slug>/` si existe.

## Referencias

Inspiran estructura/ritmo, no paleta: lenis.dev, basement.studio, unicorn.studio. Dark-only bien hecho (claridad + pulido), no clon de YouTube. GSAP solo portada si se mantiene; sin Lenis/Three/Lottie.
