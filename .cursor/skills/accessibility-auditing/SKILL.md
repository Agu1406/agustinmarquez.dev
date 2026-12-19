---
name: accessibility-auditing
description: >-
  Audita accesibilidad con el árbol aria del navegador de Cursor: labels, tab
  order, ARIA y contraste. Usar en formularios y wizards (p. ej. /briefing).
user-invocable: true
---

# Accessibility Auditing (adaptado)

Origen: [spencerpauly/awesome-cursor-skills](https://github.com/spencerpauly/awesome-cursor-skills) → `accessibility-auditing`. Precedencia: ley ES / WCAG AA → `DESIGN.md` → este skill.

## Workflow

1. Abrir la URL con `browser_navigate`.
2. Capturar árbol con `browser_snapshot`.
3. Auditar:
   - Controles sin nombre accesible
   - Inputs sin `label` / `htmlFor`
   - Roles / headings saltados
   - `aria-hidden` en focables
   - Contraste (crema/tinta/acento del sitio)
4. Probar Tab / Escape con teclado del browser tool.
5. Informar Critical / Warnings / Passed y corregir en código.

## Este sitio

- Foco: outline `--s-accent`.
- Objetivos táctiles ~44 px.
- Wizards: anunciar paso (`aria-live` / `aria-current="step"`); paneles inactivos `hidden` + `inert`.
- Sin depender solo del color para errores (texto + clase feedback).
