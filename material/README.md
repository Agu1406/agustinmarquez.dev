# Material de clases

Fuente de trabajo docente (código, apuntes markdown y PDF de prácticas/temario).
La web publica un **destilado** en `frontend/app/lib/teoria` y `frontend/app/lib/tests`.
Los PDF de centros quedan aquí para preparar clase; **no** se sirven en bloque en la web pública.

## Oleada actual

- [`java/`](java/) — Programación 0485, mapa EV1–EV3 (canon). Misma jerarquía que el módulo `java/` de [ClasesParticulares](https://github.com/Agu1406/ClasesParticulares).
- [`python/`](python/) — RD 566/2024 + paridad pedagógica con Java (EV1–EV4). Misma jerarquía que el módulo `python/` del remoto histórico.
- [`cpp/`](cpp/) — C++ / STL, mapa EV1–EV4 espejo Java/Python. Misma jerarquía que el módulo `cpp/` del remoto histórico.
- [`procesamientoparalelo/`](procesamientoparalelo/) — UNED 71023051, MPI en C (UT1–UT6). Misma jerarquía que el módulo `procesamientoparalelo/` del remoto histórico.

Abre `java/`, `python/`, `cpp/` o `procesamientoparalelo/` en el IDE (`src` como Sources Root). Editas código, ves unidades/subtemas, `teoria/`, `ejercicios/`, `practicas/` y PDF.

## Qué no va aquí

Vídeos (`.mp4`), `.zip`, `.vs`, binarios de build. El remoto viejo `ClasesParticulares` queda como archivo histórico.

## Ficha web flagship

En la web, **java**, **cpp** y **python** usan layout flagship (temario EV + tests + para quién + consulta). El destilado denso generado desde disco y los ZIP/Monaco de aula siguen siendo **Java-only** hasta una oleada posterior; cpp/python publican mapas UT manuales + bancos MCQ.

## Regenerar teoría web (Java)

Desde `frontend/`:

```bash
node scripts/material-to-teoria-java.mjs
```

Eso regenera `app/lib/teoria/temarios/java.ts` a partir de `material/java/**/teoria/*.java`.
