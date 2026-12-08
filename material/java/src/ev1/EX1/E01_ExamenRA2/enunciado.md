# E01 — Examen práctico (1.ª evaluación)

**Fuente:** original (no Apuntes DAM)  
**Módulo:** 0485 Programación · Consola Java  
**Duración:** 2 horas · **Total:** 10 puntos

## Instrucciones

1. Duración: 2 horas. Hay **3 ejercicios**; la puntuación va junto a cada título.
2. Cada ejercicio es un programa completo con clase `Main`. Lee con `Scanner` **en el orden indicado** y muestra la salida **exactamente** como en los ejemplos.
3. Solo lo visto en la evaluación: variables, operadores, entrada/salida, condicionales y bucles. No hacen falta arrays ni POO.
4. Un programa que no compila no puntúa. Entrega aunque no hayas terminado.
5. En el simulacro: sin apuntes ni Internet hasta entregar.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Ticket con IVA | 3 |
| 2. Notas con centinela | 3,5 |
| 3. Menú de la aplicación | 3,5 |
| **Total** | **10** |

---

## E01_TicketIVA (3 puntos)

Simula el cobro de un producto. Constante `IVA = 0.21`. Calcula la base (unidades × precio), el importe de IVA y el total. Muestra también el total casteado a `int` (truncado).

### Qué debe hacer el programa

1. Pide nombre (`String`), unidades (`int`) y precio unitario (`double`) con los mensajes del ejemplo.
2. Calcula base, IVA y total.
3. Tras una línea en blanco, imprime el ticket con esas etiquetas.
4. Última línea: total truncado a `int`.

### Ejemplos

**Entrada**

```text
Pan
2
1.5
```

**Salida**

```text
Diga el nombre del producto: 
Diga la cantidad de unidades: 
Diga el precio del producto: 

Producto: Pan
Unidades: 2
Base: 3.0
IVA (21%): 0.63
Total: 3.63
Total truncado (int): 3
```

---

## E02_Centinela (3,5 puntos)

Lee notas hasta el centinela **-1**. Si la nota no está en `[0, 10]` (y no es -1), error y vuelve a pedir. Clasifica: Suspenso `[0,5)`, Aprobado `[5,7)`, Notable `[7,9)`, Sobresaliente `[9,10]`.

### Qué debe hacer el programa

1. Escribe `Introduce notas [0-10]. -1 para terminar.` y pide cada nota con `Nota => ` (`print`).
2. Acumula cantidad, suma y contadores por categoría.
3. Tras el centinela, una línea en blanco y el resumen.
4. Sin notas válidas: `No se introdujo ninguna nota valida.`

### Ejemplos

**Entrada**

```text
-1
```

**Salida**

```text
Introduce notas [0-10]. -1 para terminar.
Nota => 
No se introdujo ninguna nota valida.
```

**Entrada**

```text
4
5.5
8
9.5
11
7
-1
```

**Salida**

```text
Introduce notas [0-10]. -1 para terminar.
Nota => Nota => Nota => Nota => Nota => Nota fuera de rango. Intentalo de nuevo.
Nota => Nota => 
Notas leidas: 5
Media: 6.8
Suspensos: 1
Aprobados: 1
Notables: 2
Sobresalientes: 1
```

(Los `Nota => ` van con `print`, sin salto; el salto lo aporta la tecla Intro del alumno. `Media: 6.8` es `(4 + 5.5 + 8 + 9.5 + 7) / 5`.)

---

## E03_MenuApp (3,5 puntos)

Menú `do-while` hasta salir.

### Qué debe hacer el programa

1. En cada vuelta muestra el menú del ejemplo y lee la opción (`print` en `Introduce una opción => `).
2. **1:** pide N > 0, lee N enteros, muestra `Suma = …`; si N ≤ 0: `N debe ser mayor que 0.`
3. **2:** pide un entero y muestra su tabla del 1 al 10 (`t x n = …`).
4. **3:** pide cuántos números; para cada uno `… es par.` / `… es impar.`
5. **0:** `Saliendo...` · otra opción: `Opción no válida.`

### Ejemplos

**Entrada**

```text
1
3
10
20
30
0
```

**Salida**

```text

¡Menú del programa!
[1] - Sumar N enteros
[2] - Tabla de multiplicar
[3] - Par o impar (varios)
[0] - Salir
Introduce una opción => ¿Cuántos enteros vas a sumar? => Entero 1 => Entero 2 => Entero 3 => Suma = 60

¡Menú del programa!
[1] - Sumar N enteros
[2] - Tabla de multiplicar
[3] - Par o impar (varios)
[0] - Salir
Introduce una opción => Saliendo...
```

**Entrada**

```text
2
5
0
```

**Salida**

```text

¡Menú del programa!
[1] - Sumar N enteros
[2] - Tabla de multiplicar
[3] - Par o impar (varios)
[0] - Salir
Introduce una opción => Tabla del => 5 x 1 = 5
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
Introduce una opción => Saliendo...
```

**Entrada**

```text
3
2
4
7
0
```

**Salida**

```text

¡Menú del programa!
[1] - Sumar N enteros
[2] - Tabla de multiplicar
[3] - Par o impar (varios)
[0] - Salir
Introduce una opción => ¿Cuántos números? => Número 1 => 4 es par.
Número 2 => 7 es impar.

¡Menú del programa!
[1] - Sumar N enteros
[2] - Tabla de multiplicar
[3] - Par o impar (varios)
[0] - Salir
Introduce una opción => Saliendo...
```
