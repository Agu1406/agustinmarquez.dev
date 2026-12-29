# Navegación e IA — agustinmarquez.dev

Fuente de verdad del mapa de rutas de este portfolio (clases + webs). Look y CTAs: `DESIGN.md`. Legal: `IGNORAR.md` + páginas legales. Contexto de negocio: `CONTEXT.md`.

## Navegación global (cabecera)

| Etiqueta | Destino |
|---|---|
| Marca (dominio) | `/` |
| Proyectos | `/#proyectos` |
| Servicios | `/servicios` |
| Sobre | `/#sobre` |
| Clases | `/clases` |
| Contacto | `/contacto` |

Móvil: hamburguesa accesible (drawer solo con esos enlaces). Sticky inferior: Briefing (`/briefing`) | WhatsApp fuera de `/clases`; Reservar (`/clases/reservar`) | WhatsApp en `/clases`. Ver `DESIGN.md` § CTAs móviles.

## Sitemap actual

### Portada y negocio

| Ruta | Rol | Prioridad |
|---|---|---|
| `/` | Hero, servicios, proceso, proyectos, sobre, contacto | Alta (existe) |
| `/#proyectos` | Franjas de proyectos | Alta (existe) |
| `/#servicios` | Teaser de oferta (enlace a `/servicios` y `/clases`) | Alta (existe) |
| `/servicios` | Catálogo: gráfico, redes, web, apps, clases | Alta (existe) |
| `/#proceso` | Resumen del proceso de encargo (enlace a `/proceso`) | Alta (existe) |
| `/proceso` | Cómo encargar una web (briefing → propuesta → diseño → publicación) | Alta (existe) |
| `/briefing` | Formulario de briefing de encargo (negocio, alcance, materiales) | Alta (existe) |
| `/#sobre` | Bio breve (formación, Madrid) | Alta (existe) |
| `/#contacto` | Teaser + enlace a `/contacto` | Media (ancla estable) |
| `/contacto` | Formulario, email, WhatsApp, LinkedIn, GitHub | Alta (existe) |

### Clases

| Ruta | Rol |
|---|---|
| `/clases` | Hub de asignaturas |
| `/clases/reservar` | Reserva inline Cal.com (vista mensual; aviso de días libres; `?asignatura=` opcional) |
| `/clases/reservar/ok` | Confirmación post-reserva (`noindex`; navegación desde embed `bookingSuccessfulV2`) |
| `/clases/reservar/no-disponible` | Fallo suave de reserva (`noindex`; sin redirect automático de Cal) |
| `/clases#faq` | Preguntas frecuentes (sin tarifas inventadas) |
| `/clases/<slug>` | Ficha flagship: hero → por qué elegirnos → para quién → reserva → temario (alcance + roadmap) → práctica (tests) → entorno → consulta; franjas C↔O; `FichaReserva` en todas; por qué/para quién/consulta solo flagship |
| `/clases/<slug>/teoria` | Índice de teoría |
| `/clases/<slug>/teoria/<tema>` | Tema (Java: EV1–EV3 desde `material/java`) |
| `/clases/<slug>/test` | Test / configurador (`noindex`) |
| `/clases/java/examenes` | Índice de exámenes escritos Java (`noindex`) |
| `/clases/java/examenes/<pack>` | Pack de examen: enunciado + Monaco pendiente/resuelto (`noindex`) |
| `/clases/python/examenes` | Índice de exámenes escritos Python (`noindex`) |
| `/clases/python/examenes/<pack>` | Pack de examen Python: enunciado + Monaco pendiente/resuelto (`noindex`) |
| `/clases/calidad-software` | Ficha de Calidad del Software: reserva, cinco temas y simulacros. Layout de materia, no flagship |
| `/clases/calidad-software/teoria/<tema>` | Apunte: organización, ISO 25010, PMBOK, DMAIC, Ishikawa y Pareto |
| `/clases/calidad-software/examenes` | Índice de simulacros escritos (`noindex`) |
| `/clases/calidad-software/examenes/<pack>` | Simulacro: enunciado, hoja pendiente y solución (`noindex`) |

Trabajo docente (no es ruta web): `material/java/src/ev1|ev2|ev3` — editar código ahí; la web no sirve esa carpeta.

### Temporal de clase (noindex)

| Ruta | Rol |
|---|---|
| `/clase-pec2` | PEC-2 Calidad UNED (proyector; fuera del nav y del sitemap; borrar o dejar tras la entrega) |

### Animación (material de módulo)

| Ruta | Rol |
|---|---|
| `/animacion` | Índice |
| `/animacion/<asignatura>` | Asignatura |
| `/animacion/color-iluminacion-acabado/linea-temporal` | Línea temporal |

### Legal (URLs estables)

| Ruta | Rol |
|---|---|
| `/aviso-legal` | Titular y condiciones |
| `/privacidad` | RGPD / LOPDGDD |
| `/cookies` | Cookies |
| `/derechos` | Acceso / supresión |

## Prioridad media (cuando el copy esté listo)

- `/proyectos` como página propia solo si la home se satura.

## YAGNI (no añadir por defecto)

Blog, newsletter, tres tarifas inventadas, testimonios sin cliente real, área de cliente, chatbot, binders de métricas/experimentación.

## Profundidad

Mantener jerarquía poca profunda (≤3 niveles bajo `/clases/...`). No mover `/privacidad` ni `/aviso-legal` sin redirección.

## Migas de pan

Componente: `frontend/app/components/Breadcrumbs.tsx` (nav + lista, página actual con `aria-current`).

- **Sí:** rutas con jerarquía ≥2 (fichas `/clases/<slug>`, reservar, teoría, práctica, test, `/proceso`, ramas de `/animacion/...`). Primer bloque útil dentro del contenido (junto al H1), no fijo en el layout para todas las URLs.
- **Ficha `/clases/<slug>`:** migas `Clases` → nombre de la asignatura (página actual). No usar el grupo (`Lenguaje` / `Materia`) como crumb actual: no tiene URL propia y no identifica la página.
- **No:** `/` (home), páginas de un solo nivel sin padre útil, hub `/clases` ni legales de un nivel. No inventar trail en el layout global.
