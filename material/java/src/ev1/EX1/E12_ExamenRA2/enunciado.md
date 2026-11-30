# E12 — Examen RA2 (1.ª evaluación) — estilo Modelo Apuntes DAM

Adaptado con permiso de [apuntesdam.com](https://apuntesdam.com/subject/programacion/examen-practico) (examen práctico 1.ª eval).
Consola. Sin POO, sin arrays, sin ficheros. Un `Main` / `Done` por carpeta. Ver `../FUENTES.md`.

Duración orientativa: 2 h · 4 ejercicios · 10 puntos.

---

## E01_MaquinaExpendedora (2,5 puntos)

1. Lee un entero `codigo` (1 agua, 2 refresco, 3 snack) y un `double` `pago`.
2. Precios: agua 0.80, refresco 1.20, snack 1.50 (`Locale.US`).
3. Si el código no es 1–3 o el pago es negativo: `Datos no validos`.
4. Si el pago es menor que el precio: `Pago insuficiente`.
5. Si no: muestra `Producto servido` y `Cambio: X.XX` con dos decimales.

---

## E02_ContadorVocales (2,5 puntos)

1. Lee enteros que representan códigos Unicode de caracteres hasta el centinela `-1` (no cuenta).
2. Cuenta cuántos son vocales (`a e i o u` / `A E I O U`) usando el valor entero del carácter.
3. Si no hay lecturas antes de `-1`: `Sin datos`.
4. Si las hay: `Vocales: N`.

(Simplificación didáctica: el alumno lee `int` y compara con `'a'`, `'e'`, …)

---

## E03_TablaMultiplicarRango (2,5 puntos)

1. Lee `inicio` y `fin` (enteros). Si `inicio > fin`: `Intervalo no valido`.
2. Para cada `n` en `[inicio, fin]`, muestra la tabla del `n` del 1 al 10: `n x k = producto`.
3. Método `static void tabla(int n)` obligatorio.

---

## E04_MenuDescuentos (2,5 puntos)

1. Menú en bucle: `1` compra, `2` salir.
2. En compra: lee `importe` (`double`) y `socio` (1 sí / 0 no).
3. Descuento 10 % si socio==1 y importe>=50; 5 % si socio==1; 0 si no.
4. Muestra `Total: X.XX` (`Locale.US`).
5. Opción inválida: `Opcion no valida` y sigue.
6. Método `static double totalConDescuento(double importe, int socio)`.
