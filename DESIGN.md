# DESIGN.md

Reglas visuales, de código, legales y de copy para este sitio. Si una decisión choca con este archivo, gana este archivo.

Las reglas de proceso, legal y anti-slop viven también en `IGNORAR.md` y `.cursor/rules/`. **El look (colores, tipografía, movimiento) lo define solo este `DESIGN.md`:** no reutilizar paleta ni fuentes de otro cliente o repo.

La web vive en `frontend/app/(site)/` y usa el tema `.site-theme` (`site.css`). Las webs de clientes publicadas viven en su propio repositorio y aquí solo se enlazan.

## Idea

Portfolio y clases particulares en **modo claro fijo** (sin toggle): papel/crema, tipografía negra esfera, acero para secundarios y acento azul VS Code. Superficies `#F3EFE6` / `#E8E3D5`, texto `#18181A`, acento `#007ACC`. Nada de cartel Marvel, azul pastel genérico de plantilla IA, morado genérico ni crema genérica de plantilla IA. Nada que parezca plantilla ni web hecha con un prompt. Los hex son de una paleta de referencia visual; **no** hay marca Rolex ni copy asociado en la UI.

## Color (sitio) — solo claro

`color-scheme: light`. No hay `prefers-color-scheme` que cambie la UI. Sin interruptor de tema.

| Token | Valor | Uso |
|---|---|---|
| `--s-bg` | `#F3EFE6` | Fondo de página (crema papel) |
| `--s-surface` | `#E8E3D5` | Franjas alternas, pie, paneles (marfil) |
| `--s-text` | `#18181A` | Texto principal (negro esfera; AA sobre bg/surface) |
| `--s-muted` | `#4A4D50` | Secundario (gris pizarra; AA sobre bg) |
| `--s-accent` | `#007ACC` | Enlaces al pasar, botones, foco (azul VS Code) |
| `--s-accent-hover` | `#005A9E` | Hover de botones (más oscuro sobre claro) |
| `--s-accent-fg` | `#F3EFE6` | Texto sobre botón acento |
| `--s-line` | `#9FA4A8` | Filetes (acero) |
| `--s-ko` | `var(--s-accent)` | Error / fallo; título `.s-aviso--error` (alias del acento, no un segundo hex) |
| `--s-ok` | `#3D7A4A` | Acierto en tests; título `.s-aviso--ok` |
| `--s-warn` | `#9A6B2F` | Aviso / precaución; título `.s-aviso--warn` |
| `--s-hero-veil` | `rgba(24, 24, 26, 0.72)` | Velo oscuro sobre foto (texto claro encima) |
| `--s-on-dark` | `#E8E3D5` | Texto sobre velo / media oscura |
| `--s-muted-on-dark` | `#9FA4A8` | Secundario sobre velo |
| `--s-header-bg` | `#18181A` | Cabecera y drawer (oscuro sobre sitio claro) |
| `--s-header-fg` | `#E8E3D5` | Marca y nav en cabecera |
| `--s-header-line` | `#4A4D50` | Filetes de cabecera / hamburguesa |
| `--s-logo-well` | `#FFFFFF` | Pozo de logos (marcas legibles; excepción al «no blanco puro» de página) |
| `--s-panel-gutter` | `1px` | Separación entre franjas |

Sin degradados de adorno. Sin sombras difusas de plantilla. Sin orbes. Sin neón.

## Tipografía

- Sitio: Schibsted Grotesk (`--font-schibsted`).
- Código, índices, cronómetro, slugs: JetBrains Mono (`--font-jetbrains`).
- No Inter. No Geist. No Space Grotesk. No Instrument Serif. Sin cursiva de adorno en titulares.
- **Escala (7 pasos, tokens `--s-text-*` en `site.css`):** no inventar `rem` sueltos; usar el escalón más cercano.
  - `--s-text-caption` · 0.8125rem — meta densa, sticky labels, contadores.
  - `--s-text-ui` · 0.9375rem — breadcrumbs, mono labels, footer, feedback, nav fina.
  - `--s-text-body` · 1.125rem — cuerpo por defecto.
  - `--s-text-lead` · 1.25rem — lead de panel / párrafo destacado.
  - `--s-text-subhead` · 1.375rem — H3 / títulos dentro de sección.
  - `--s-text-section` · 2.125rem (md 2.75rem) — H2 de franja (`.s-band-heading`).
  - `--s-text-display` · 2.75rem (escritorio ≥1024: 3.75rem) — H1 de página / hero. En tablet el split no cabe un H1 de 3.75rem.
- Utilidades: `.s-text-caption` / `.s-text-ui` / `.s-text-body` / `.s-text-lead` / `.s-text-subhead`. Display y section van en H1 / `.s-band-heading`.
- Equivalencia Tailwind (si hace falta en JSX): `text-sm`≡ui · `text-base`≡body · `text-lg`≡lead · `text-xl`≡subhead. Preferir clase `.s-text-*` o el token en CSS. Los H1/H2 usan `--s-text-display` / `--s-text-section`, no un rem suelto.
- Teoría/test densos: caption o ui; no inventar un octavo intermedio.

## Composición

- Un `h1` por página. Titular con peso, párrafo corto, luego contenido.
- Cabecera sticky **oscura** (`--s-header-bg` / `--s-header-fg`): dominio + nav en texto claro (no chips de color). Hover/foco en `--s-accent`. Móvil: hamburguesa 44×44 (SVG propio) con `aria-label` / texto sr-only «Menú» / «Cerrar menú»; no Lucide ni icono sin nombre accesible.
- Pie **oscuro** (misma base que cabecera: `--s-header-bg` / `--s-header-fg`), enlaces claros, NAP breve. Iconos SVG propios en contacto y enlaces externos de proyectos (no Lucide).
- **Viewports (estándar):** canvas principal de QA = portátil CSS **~1280–1920** (Full HD 1920×1080; también 1366×768 y 1536×864 con escala Windows). Tres rangos del sitio: **&lt;768** móvil; **768–1023** tablet / portátil estrecho (sticky CTA visible); **≥1024** escritorio (sin sticky). Contenido: `SiteBand` `maxWidth` default **5xl (64rem)**; **3xl** solo prosa estrecha. No inventar breakpoints nuevos (1280/1440) salvo petición explícita. Al revisar UI: comprobar al menos ~375, ~768, ~1366 y ~1920 (anchos CSS).
- **Franjas (estándar del sitio):** páginas full-bleed con `.s-band` / `.s-band-dark`. Primera franja **siempre clara** (crema). Alternar **clara ↔ oscura tinta** (`.s-band-dark` = `--s-header-bg` / `--s-header-fg`). Preferir **última franja de contenido clara** antes del footer (número impar de franjas, o fusionar la cola). Anclas de portada (`/#servicios`, `/#sobre`, `/#contacto`) siguen este ritmo. `/clases/java` y `/proceso` usan el mismo patrón. `/clases/reservar` con 2 franjas (C–O) puede terminar oscura. No aplicar a legales ni a fichas sin franjas todavía. En series con índice (`ProjectPanel`, `HomePanel` + `dark`): tras una clara previa, el 1.º bloque oscuro usa `index % 2 === 0` si la serie empieza en oscuro. **Título de franja:** H2 con `.s-band-heading` (centrado, bold, `--s-text-section`, tracking tight; en oscuro `--s-header-fg`). No usarlo en legales (`.s-prose`) ni en demos de teoría (`.s-tema-material-h2--demo`, alineados a la izquierda).
- **Portada:** aplica el estándar C–O–… y acaba en contacto claro. Tras el hero claro, `#servicios` va oscura y `#proceso` clara. Split texto|imagen en hero/proyectos. Sin tarjetas en el primer viewport.
- **Hub `/clases`:** hero diagonal + rejilla de materias en oscura + FAQ (y créditos) en clara. Cada tile: pictograma + nombre + CTA «Ver más» (solo el botón enlaza); no franjas split por materia. Sin buscador en cabecera.
- **Hero diagonal (estándar de intros de landings):** componente `HeroDiagonal` (PageIntro tipado + CTA obligatorio + `afterCta` opcional). Desktop: split diagonal izquierda copy / derecha imagen. Móvil (&lt;768px): imagen a sangre + velo `--s-hero-veil`. El copy va centrado en vertical dentro del hero; no se ancla al borde inferior. **Altura unificada:** `min(100svh, 720px)` en todos los rangos. En tablet (768–1023) el hero puede crecer si el copy y los CTA no caben. Portada: `variant` default + `HOME_HERO_IMAGE`; keywords en `h1`/lead (`HOME_SEO`); NAP local compacto (localidad + teléfono), sin nombre/dominio de marca en el hero. Resto: `variant="ficha"` (velo/links AA en móvil). CTAs: fila `.s-cta-row` con par **contextual** (no siempre Reservar/WhatsApp): hub materias/FAQ; fichas Reservar+temario/test/materias; contacto correo+WhatsApp y lista copiable debajo (`afterCta`). Assets en `HERO_IMAGES` / `JAVA_HERO_IMAGE`.
- **Paneles split (`HomePanel`):** texto | media. Por defecto en `.s-band-inner` con foto/shot en desktop corte diagonal `.s-panel-media--diagonal` (mismo ángulo que el hero; reverse = clip espejo); sin borde ni radio. Prop opcional `bleed`: media a sangre (alto de franja + lateral exterior), como el hero; lo usa «Para quién» en fichas flagship. Logo/`type`: pozo cuadrado `.s-panel-logo` sin clip ni bleed. En `.s-panel-copy` el `.s-band-heading` va alineado al inicio. Franjas con `ConsultaForm` usan `ConsultaBand` = `SiteBand` + formulario centrado (sin imagen).
- Botón primario (`.s-btn`): fondo `--s-accent`, texto `--s-accent-fg` (crema), borde `--s-line`. Hover: `--s-accent-hover`.
- Botón secundario (`.s-btn-secondary`): fondo transparente, texto `--s-text`, borde `--s-line`. Hover: fondo `--s-surface` (en franja surface, `--s-bg`).
- Texto sobre foto con velo: `--s-on-dark` / `--s-muted-on-dark` (no usar `--s-text` oscuro ahí).
- Callouts (`.s-aviso`): borde `--s-line`, no borde de color; semántica solo en el título mono (default/`--info` → `--s-accent`; `--warn` → `--s-warn`; `--error` → `--s-ko`; `--ok` → `--s-ok`). Cuerpo con `--s-text` (no `.s-muted` dentro del aviso). **Excepción:** `.s-aviso--ventana` (ficha reserva «Cómo reservar»): marco `3px` `--s-accent`, barra de título `--s-accent` / texto `--s-accent-fg`, cuerpo crema; sin sombra ni modal. Reserva en ficha: componente único `FichaReserva` (aviso ventana + días libres + booker).
- Radio de borde: 4 px. Objetivos táctiles de 44 px. Foco: outline `--s-accent`.
- Sin tarjetas con borde de color. Sin tres cajas con icono en fila. Sin bento. Sin badge sobre el titular.
- Iconos: solo si hacen falta, SVG propio. No Lucide. No emojis.
- `prefers-reduced-motion`: anula movimiento. GSAP solo en portada si se mantiene; sin JS o con reduced-motion, estático. No Three.js ni Lottie ni Lenis.

## CTAs móviles (estándar)

Patrón compartido entre webs (mismas medidas que Cerrajería/Getafe). El secundario es siempre **WhatsApp**. El primario sigue la visita: **Briefing** (`/briefing`) fuera de `/clases`, y **Reservar** (`/clases/reservar`) en `/clases` y fichas.

1. Cabecera móvil: solo hamburguesa accesible (borde, 44 px). WhatsApp no va en la cabecera (está en la sticky). El drawer solo lista navegación; no duplica los CTAs.
2. Barra inferior 50/50 (`.s-sticky-cta`): fondo tinta como footer/cabecera (`--s-header-bg` / borde `--s-header-line`); primario + secundario encima. Siempre visible en móvil y tablet desde el primer pintado. Oculta desde **1024 px**; oculta también en `orientation: landscape` bajo 1024 px. Altura de barra ~**104 px**, botones en columna con icono SVG **32 px** + label mínimo **16 px** (o `--s-text-body` si es mayor) / weight **700**, `min-height` del botón ~**5.5 rem**, gap fino entre mitades. Botones de **esta** paleta (`--s-accent` / crema `--s-bg`). Hover: primario `--s-accent-hover`; secundario borde/texto `--s-accent` y fondo `--s-surface`. Foco visible con outline acento.
3. Sin FABs circulares. Briefing o Reservar / WhatsApp usable sin depender de un FAB. Sin Booksy ni «Llamar» de barbería.

## Marca y favicon (proceso estándar, estilo de esta web)

1. Colores de **esta** paleta: fondo `--s-bg` + acento `--s-accent` (azul VS Code).
2. Monograma «A» en SVG 64×64 → `frontend/public/favicon.svg`.
3. Enlazar en el layout (`rel="icon" type="image/svg+xml"`).
4. Cabecera: tipografía de marca ± SVG. No Lucide ni emoji como logo.
5. No copiar monograma ni paleta de otro cliente; no usar marcas de relojería.

## Imágenes de la portada (proyectos)

Cada proyecto en `PROJECTS` usa una captura del viewport de su URL principal (`frontend/public/home/proyecto-*-shot.webp`). El `alt` indica que es captura de esa portada. Regenerar con `node scripts/capture-project-homes.mjs` desde `frontend/`. El hero del portfolio (`HOME_HERO_IMAGE`, p. ej. `home/home.jpg`) es foto real; el `alt` es factual, no stock ni foto de IA. Franja Sobre: retrato real en `home/sobre-agustin.webp` (`HOME_SOBRE.image`); no stock ni foto de IA.

## Covers del hub `/clases` (logos / marcas)

En `frontend/public/clases/covers/<slug>.svg`. Campo `image` en `CLASES` (`kind: "logo" | "type"`; `brandHex` puede existir en datos pero la rejilla no lo usa). Uso **informativo**; **no** endorsement. Pozo `--s-logo-well`; pictogramas `logo` tintados con `--s-accent` vía máscara CSS. Sin pictograma (`type`): texto del nombre en `--s-accent` sobre el pozo (no SVG con hex suelto). Java hub: taza genérica propia (no el Coffee Cup de Oracle ni Duke/OpenJDK). Créditos en el FAQ del hub. Ficha `/clases/java`: hero `JAVA_HERO_IMAGE` (`clases/java/hero-escritorio.jpg`); resto de fichas: `HERO_IMAGES.claseFicha`. Luego franjas; sin wallpaper a pantalla completa ni split en apuntes/temario.

## Código

SOLID, DRY, Singleton (solo donde haga falta una instancia) y CRUD con D = inactivar. Fuente de verdad: `clases.ts`, `tests/`, `teoria/`, `site.ts` (`LEGAL`, `CAL`).

## Prohibido (patrones de web hecha con IA)

Degradados de adorno (también en texto), glassmorphism, liquid glass, sombras difusas, emojis, iconos genéricos en cajas, bento, badges sobre el titular, haz de luz al cursor, orbes, rejillas de puntos, destellos, grano sobre degradado, Inter / Geist / Space Grotesk, shadcn sin tocar, tres tarjetas de features, tres tarifas, viñetas con check, terminal de adorno, morado con negro de plantilla, neón, pasteles, arcoíris, testimonios falsos, cartel Marvel / Ben-Day / bocadillos.

**Autorizado:** UI **solo clara** (papel/crema) con contraste AA; fondo de página crema, no blanco puro (el pozo de logos sí puede ser `#FFFFFF`). Logos de lenguajes solo en `/clases`.

**Deslop (este repo):** tipo grande según la escala de arriba. H1 = oferta. CTA con verbo. Copy corto. Foto real. Nombre en Sobre/pie/legal, no en el hero. Sin badge de marketing sobre el titular. Sin stats ni reseñas inventadas. No cambiar el crema por otra paleta. Nav de 5. Precios no se publican mientras `CONTEXT.md` diga «No publicado».

**Excepción:** `/animacion/.../linea-temporal` (noindex) usa TimelineJS (Knight Lab) con UI clara de terceros. No restylar el vendor ni inventar tokens paralelos; el resto del sitio sigue light-only `--s-*`.

Una web de cliente publicada no se copia aquí: se enlaza.

## Legal (para no pintar una app que acabe en líos)

Aviso legal, privacidad, cookies y `/derechos` ya existen. Datos en `LEGAL` (`frontend/app/lib/site.ts`). Cal.com solo bajo clic en `ReservaClase`; plazos en `RETENTION`.

## Clases: mapa de URLs

Hub `/clases`. Ficha `/clases/<slug>`. Teoría `/clases/<slug>/teoria/<tema>`. Test `/clases/<slug>/test` (`noindex`). Exámenes prácticos en `/clases/java/examenes` y `/clases/python/examenes` (`noindex`). Catálogo en `clases.ts`. Reserva con `CAL` en `site.ts`. Confirmación en `/clases/reservar/ok` vía evento del embed (el redirect nativo de Cal es de plan Team; ver `frontend/README.md`).

Fuente de aula: `material/<lang>/` (Java en oleada 1). La web publica destilados en `lib/teoria` y `lib/tests`, no el árbol IDE ni PDF de centros en `/public`.

## Tests

Tipo, modo examen/ayuda, orden, cronómetro opcional. PDF de simulacro en `public/clases/<slug>/` si existe.

## Referencias

Inspiran estructura/ritmo, no paleta: lenis.dev, basement.studio, unicorn.studio. Dark-only bien hecho (claridad + pulido), no clon de YouTube. GSAP solo portada si se mantiene; sin Lenis/Three/Lottie.
