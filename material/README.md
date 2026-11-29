# Material de clases

Fuente de trabajo docente (código, apuntes markdown y PDF de prácticas/temario).
La web publica un **destilado** en `frontend/app/lib/teoria` y `frontend/app/lib/tests`.
Los PDF de centros quedan aquí para preparar clase; **no** se sirven en bloque en la web pública.

## Oleada actual

- [`java/`](java/) — Programación 0485, mapa EV1–EV3 (canon). Misma jerarquía que el módulo `java/` de [ClasesParticulares](https://github.com/Agu1406/ClasesParticulares).

Abre `java/` en el IDE (`src` como Sources Root). Editas `.java`, ves `ev1` / `ev2` / `ev3`, `teoria/`, `ejercicios/`, `practicas/` y PDF.

## Qué no va aquí

Vídeos (`.mp4`), `.zip`, `.vs`, binarios de build. El remoto viejo `ClasesParticulares` queda como archivo histórico.

## Regenerar teoría web (Java)

Desde `frontend/`:

```bash
node scripts/material-to-teoria-java.mjs
```

Eso regenera `app/lib/teoria/temarios/java.ts` a partir de `material/java/**/teoria/*.java`.
