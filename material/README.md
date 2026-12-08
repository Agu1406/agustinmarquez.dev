# Material de clases

Fuente de trabajo docente (código, apuntes markdown y PDF de prácticas/temario).
La web publica un **destilado** en `frontend/app/lib/teoria` y `frontend/app/lib/tests`.
Los PDF de centros quedan aquí para preparar clase; **no** se sirven en bloque en la web pública.

## Oleada actual

- [`java/`](java/) — Programación 0485, mapa EV1–EV3 (canon). Misma jerarquía que el módulo `java/` de [ClasesParticulares](https://github.com/Agu1406/ClasesParticulares).
- [`python/`](python/) — RD 566/2024 + paridad pedagógica con Java (EV1–EV4). Misma jerarquía que el módulo `python/` del remoto histórico.
- [`procesamientoparalelo/`](procesamientoparalelo/) — UNED 71023051, MPI en C (UT1–UT6). Misma jerarquía que el módulo `procesamientoparalelo/` del remoto histórico.

Abre `java/`, `python/` o `procesamientoparalelo/` en el IDE (`src` como Sources Root). Editas código, ves unidades/subtemas, `teoria/`, `ejercicios/`, `practicas/` y PDF.

## Qué no va aquí

Vídeos (`.mp4`), `.zip`, `.vs`, binarios de build. El remoto viejo `ClasesParticulares` queda como archivo histórico.

## Regenerar teoría web (Java)

Desde `frontend/`:

```bash
node scripts/material-to-teoria-java.mjs
```

Eso regenera `app/lib/teoria/temarios/java.ts` a partir de `material/java/**/teoria/*.java`.
