---
name: design-dna
description: >-
  Extrae y aplica dirección visual (jerarquía, ritmo, composición) con Design DNA.
  En este repo: descartar colores/efectos de referencias; el look lo marca DESIGN.md
  y tokens --s-*. Usar al pulir UI (p. ej. /briefing) o al contrastar jerarquía.
---

# Design DNA (adaptado a agustinmarquez.dev)

Origen: [zanwei/design-dna](https://github.com/zanwei/design-dna). **Precedencia:** ley ES → `IGNORAR.md` / `DESIGN.md` → rules del repo → este skill.

## Reglas de este repo

- Look: solo `DESIGN.md` + `--s-*` en `frontend/app/(site)/site.css`.
- **Descartar** paleta, tipografía, sombras, glass, orbes y efectos 3D/WebGL de cualquier referencia o del skill upstream.
- Sin Lucide, emojis de adorno, GSAP/Three/Lottie/Lenis salvo que `DESIGN.md` lo autorice (GSAP solo portada si se mantiene).
- Radio 4 px; franjas `SiteBand`; formularios premium = `.s-aviso--ventana` (consulta / briefing).

## Cuándo usarlo

1. Criticar jerarquía y ritmo de una pantalla ya acotada por DESIGN.md.
2. Comparar con un patrón interno del sitio (consulta ventana, hero diagonal), no con webs ajenas.
3. No regenerar un design system paralelo ni JSON de tokens nuevos.

## Checklist breve (fase apply)

- ¿Un trabajo claro por sección?
- ¿Progreso / estado visible sin ruido?
- ¿Tipografía en escalones `--s-text-*` (escala actual de `DESIGN.md`)?
- ¿H1 dice la oferta, sin badge de marketing encima?
- ¿CTA primario con verbo de acción?
- ¿Copy corto, sin stats ni reseñas inventadas?
- ¿Contraste AA (texto / muted / on-dark)?
- ¿Movimiento solo CSS + `prefers-reduced-motion`?
- ¿Paleta crema de este `DESIGN.md`, no beige genérico ni paleta nueva?
