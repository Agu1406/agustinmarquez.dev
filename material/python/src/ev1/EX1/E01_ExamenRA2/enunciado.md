# E01 — Examen RA1 / RA3 / RA5

Consola. Sin POO, sin ficheros ni GUI. Un script por carpeta de ejercicio.

Origen: Java `ev1/EX1/E01_ExamenRA2`.

---

## E01_TicketIVA (3 puntos)

Simula el cobro de un producto:

1. Pide: nombre (`str`), unidades (`int`) y precio unitario (`float`).
2. Constante `IVA = 0.21`.
3. Calcula base, IVA y total (base + IVA).
4. Muestra un ticket con esos datos.
5. Muestra también el total convertido a `int` con `int()` y comenta por qué puede diferir.

### Ejemplo

**Entrada:**

```text
Pan
3
1.50
```

**Salida:**

```text
Diga el nombre del producto: Pan
Diga la cantidad de unidades: 3
Diga el precio del producto: 1.50

Producto: Pan
Unidades: 3
Base: 4.5
IVA (21%): 0.945
Total: 5.445
Total truncado (int): 5
```

---

## E02_Centinela (3,5 puntos)

Lee notas hasta que el usuario escriba **-1**:

1. Si la nota no está en [0, 10] (y no es -1), error y vuelve a pedir.
2. Clasifica: Suspenso `[0,5)`, Aprobado `[5,7)`, Notable `[7,9)`, Sobresaliente `[9,10]`.
3. Al final: cantidad, media y cuántas de cada categoría.
4. Si no hay notas válidas, indícalo (no dividas entre 0).

### Ejemplo

**Entrada:**

```text
7.5
4
11
9
-1
```

**Salida:**

```text
Introduce notas [0-10]. -1 para terminar.
Nota => 7.5
Nota => 4
Nota => 11
Nota fuera de rango. Intentalo de nuevo.
Nota => 9
Nota => -1

Notas leidas: 3
Media: 6.833333333333333
Suspensos: 1
Aprobados: 0
Notables: 1
Sobresalientes: 1
```

---

## E03_MenuApp (3,5 puntos)

Menú con `while True` + `break` hasta salir:

```text
[1] Sumar N enteros
[2] Tabla de multiplicar
[3] Par o impar (varios)
[0] Salir
```

- **1:** pide N > 0, lee N enteros, muestra la suma (`for`).
- **2:** pide un entero y muestra su tabla del 1 al 10.
- **3:** pide cuántos números; para cada uno indica par o impar.
- **0:** salir. Otra opción: mensaje de error.

### Ejemplo

**Entrada:**

```text
1
3
10
20
30
2
5
0
```

**Salida:**

```text

¡Menú del programa!
[1] - Sumar N enteros
[2] - Tabla de multiplicar
[3] - Par o impar (varios)
[0] - Salir
Introduce una opción => 1
¿Cuántos enteros vas a sumar? => 3
Entero 1 => 10
Entero 2 => 20
Entero 3 => 30
Suma = 60

¡Menú del programa!
[1] - Sumar N enteros
[2] - Tabla de multiplicar
[3] - Par o impar (varios)
[0] - Salir
Introduce una opción => 2
Tabla del => 5
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50

¡Menú del programa!
[1] - Sumar N enteros
[2] - Tabla de multiplicar
[3] - Par o impar (varios)
[0] - Salir
Introduce una opción => 0
Saliendo...
```
