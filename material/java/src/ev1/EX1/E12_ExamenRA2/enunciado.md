# E12 — Examen práctico 1.ª evaluación (Modelo A) — Apuntes DAM

Fuente autorizada: [apuntesdam.com](https://apuntesdam.com/subject/programacion/examen-practico). Ver `../FUENTES.md`.

Duración: 2 h · 4 ejercicios · 10 puntos.
Solo variables, operadores, E/S, condicionales, bucles y métodos (sin arrays ni métodos de String).

## E01_IndiceMasaCorporal (2 puntos)

Lee peso y altura (`double`, `Locale.US`). Si alguno es 0 o negativo: `Datos no válidos`.
Si no: `IMC: 22.9` (un decimal) y `Categoría: Normal` (Bajo peso / Normal / Sobrepeso / Obesidad).

## E02_TicketCompra (2,5 puntos)

Lee `n` y `n` líneas unidades (int) + precio (`double`). Si `n` es 0: `Sin artículos`.
Si no: `Artículos:`, `Total:`, `Línea más cara:`, si total > 50 `Descuento:` 10 %, `A pagar:` (dos decimales y €).

## E03_NumerosCapicua (2,5 puntos)

Métodos `invertir` y `esCapicua`. Intervalo [a,b]; si a negativo o a>b: `Intervalo no válido`.
Lista de capicúas o `Ninguno`, luego `Total:`.

## E04_MaquinaExpendedora (3 puntos)

Precio en céntimos; monedas 200/100/50/20/10/5; 0 cancela. `desglosar(cambio)`.
