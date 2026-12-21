# E03 — Examen RA1 / RA3 / RA5

Consola. Sin POO, sin ficheros ni GUI. Un script por carpeta de ejercicio.

Origen: Java `ev1/EX1/E03_ExamenRA2`.

---

## E01_ConversorMonedas (2 puntos)

Convierte euros ↔ dólares:

1. Pide la cantidad (`float`).
2. Pide el valor de cambio (p. ej. cuántos dólares vale 1 euro, o cuántos euros vale 1 dólar).
3. Elige el sentido de la conversión.
4. Muestra el resultado.

### Ejemplo

**Entrada:**

```text
100
1.08
2
```

**Salida:**

```text
Introduce la cantidad que deseas convertir => 100
¿Cuantos dolares son un euro? => 1.08

¡Opciones de conversión!
[1] - Dolares a Euros.
[2] - Euros a Dolares.

Introduce una opción => 2
CONVERSIÓN COMPLETA => 100.00€ = 108.00$
```

---

## E02_TerminadosEn3 (3 puntos)

Lee enteros positivos hasta que llegue uno **negativo**.

Cuenta cuántos terminan en 3 (`n % 10 == 3`).

El negativo no se cuenta; solo corta la secuencia. Muestra el contador al final.

### Ejemplo

**Entrada:**

```text
13
23
10
33
-1
```

**Salida:**

```text
Introduce un número => 13
Introduce un número => 23
Introduce un número => 10
Introduce un número => 33
Introduce un número => -1
¡Fin del bucle!
¡Un total de 3 números ingresados acababan en tres!
```

---

## E03_AprenderASumar (5 puntos)

1. Pide N (entre 2 y 50). Si no, error y fin.
2. Genera N sumas de 3 números aleatorios entre 10 y 100.
3. Muestra cada suma (`a + b + c = ?`) y lee la respuesta.
4. Indica si es correcta o incorrecta.
5. Pierde al llegar a **N // 2** errores (división entera) y para.
6. Si termina las N sumas sin llegar a ese tope, gana.

Ejemplo: N = 4 → máx. 2 errores. N = 5 → máx. 2 errores.

### Ejemplo

Los sumandos son aleatorios; aquí se muestra una partida inventada coherente (N = 4, máx. 2 errores).

**Entrada:**

```text
4
60
80
95
200
```

**Salida:**

```text
¿Cuántas sumas quieres practicar? (2-50) => 4

Suma 1 de 4:
15 + 20 + 25 = ? => 60
Correcto.

Suma 2 de 4:
30 + 40 + 10 = ? => 80
Correcto.

Suma 3 de 4:
12 + 18 + 22 = ? => 95
Incorrecto. Era 52.
Errores: 1 / 2

Suma 4 de 4:
50 + 60 + 70 = ? => 200
Incorrecto. Era 180.
Errores: 2 / 2
Has perdido: demasiados errores.
```
