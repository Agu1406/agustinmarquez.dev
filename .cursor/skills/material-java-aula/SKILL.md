---
name: material-java-aula
description: >-
  Crear o expandir teoría y ejercicios en material/java con el estilo de aula
  del titular (Scanner teclado, vars al inicio, sin i/j/k, sin banners INICIO/FIN).
  Usar al tocar UT1–UT3, pares Pendiente/Resuelto o demos U0N.
---

# Material Java de aula

## Cuándo usar

Al añadir o reescribir `.java` bajo `material/java/src/`, sobre todo `teoria/` y `ejercicios/`.

## Fuentes de verdad

1. `material/java/README.md` — mapa UT/EV y nomenclatura.
2. `material/java/.cursor/rules/estilo-codigo-aula.mdc` — estilo de código.
3. `material/java/.cursor/rules/ejercicios-javadoc.mdc` — JavaDoc Pendiente/Resuelto.

## Títulos visibles (web / temario)

- IDs y clases Java pueden seguir `U01_Programa1` / CamelCase.
- **Headings** (H1–H6, H3 de temario, H2 de demos, títulos de ejercicio en UI): siempre humanizados con espacios (`Programa 1`, `Compilar y ejecutar terminal`). Nunca CamelCase ni letra+dígito pegados en el texto visible. Fuente: `frontend/app/lib/teoria/titulosMaterial.ts`; chequeo: `npm run check:titulos` en `frontend/`.

## Checklist teoría

- [ ] Mono-clase: `U{NN}_Nombre.java` **sin** sufijo `Intro`.
- [ ] **POO multi-clase:** directorio `teoria/U{NN}_Nombre/` con `Coche.java` / `Main.java` (nombres naturales); sin `static class` de modelo en el driver; `package` = ruta.
- [ ] Orden didáctico del subtema (primitivos antes que casteos; while → do-while → for; etc.).
- [ ] Sin `¡INICIO/FIN DEL PROGRAMA!`; usar `\n` si hace falta.
- [ ] Variables al inicio de cada método; contadores descriptivos.
- [ ] Si hay `Scanner`: solo `teclado`, sin `close`.
- [ ] JavaDoc **sencillo**: 1–4 frases, texto plano (sin `<p>`/`<b>`/`<br>`/`<ul>`), sin `@param`/`@return`/`@throws` de ceremonia; pie con `https://agustinmarquez.dev`. Detalle largo → comentarios `/* … */` en el código.

## Checklist PDF al añadir material

- [ ] Prácticas/exámenes: `{comunidad}-{centro}-{nombre}.pdf`.
- [ ] Teoría de centro: `{comunidad}-{centro}-{tema}-teoria.pdf`.
- [ ] Materiales/autoaval: `{comunidad}-{centro}-{codigo-o-tema}.pdf`.
- [ ] PDF propio / generado por nosotros: `madrid-agustinmarquezdev-{tema}.pdf` (nunca `interno-` ni `desconocido` en PDF; no usar prefijo de un IES para lo nuestro).
- [ ] Plantillas sintéticas: `interno-ejemplo-…` / `interno-tpp-…` solo en `.md`.
- [ ] Sin espacios, tildes, `_` de código de centro ni `--` doble (ver `material/java/README.md`).

## Checklist ejercicios

- [ ] Par `E{NN}_…_Pendiente` + `E{NN}_…_Resuelto` (mismo nombre base).
- [ ] Volumen: ≥10 por carpeta sencilla; en subtemas ricos, **10 por concepto/bloque** de teoría.
- [ ] Pendiente: `OBJETIVO:` corto en texto plano. Resuelto: `OBJETIVO:` + `SOLUCIÓN:` (sencillos, sin ensayos).
- [ ] `u01entornojvmjdk` pendiente: **sin** `class`/`main`. Resto: `package` + `class` + `main`.
- [ ] Mismo estilo de código que la rule de aula.
- [ ] Sin Scanner en u01 entorno; en bucles/condicionales, `teclado` sin cerrar.

## Tras tocar teoría publicada en la web

Desde `frontend/`: `node scripts/material-to-teoria-java.mjs`. No inventar tests en `lib/tests/java.ts` salvo que el titular lo pida.

## Anti-patrones

- HTML de presentación en el cuerpo del JavaDoc (`<p>`, `<b>`, `<br>`).
- URL con `www.agustinmarquez.dev` (usar `https://agustinmarquez.dev`).
- Propagar a Python/C#/C++ en la misma oleada (README Fase B).
- Usar `i`/`j`/`k`, declarar variables a mitad de método, o `scanner.close()`.
