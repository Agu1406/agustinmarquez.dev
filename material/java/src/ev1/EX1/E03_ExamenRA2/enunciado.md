# E03 — Examen práctico (1.ª evaluación)

**Fuente:** original (no Apuntes DAM)  
**Módulo:** 0485 Programación · Consola Java  
**Duración:** 2 horas · **Total:** 10 puntos

## Instrucciones

1. Duración: 2 horas. Hay **3 ejercicios**; la puntuación va junto a cada título.
2. Cada ejercicio es un programa completo con clase `Main`. Lee con `Scanner` **en el orden indicado** y muestra la salida **exactamente** como en los ejemplos.
3. Solo lo visto en la evaluación: variables, operadores, entrada/salida, condicionales, bucles y, donde haga falta, `Random`. No hacen falta arrays ni POO.
4. Un programa que no compila no puntúa. Entrega aunque no hayas terminado.
5. En el simulacro: sin apuntes ni Internet hasta entregar.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Conversor de monedas | 2 |
| 2. Terminados en 3 | 3 |
| 3. Aprender a sumar | 5 |
| **Total** | **10** |

---

## E01_ConversorMonedas (2 puntos)

Convierte euros ↔ dólares con un factor «dólares por un euro».

### Qué debe hacer el programa

1. Lee la cantidad (`double`).
2. Lee cuántos dólares son un euro.
3. Muestra el menú de opciones y lee `1` (dólares → euros) o `2` (euros → dólares).
4. Imprime con `printf` dos decimales según el sentido, o el mensaje de opción no válida.

### Ejemplos

**Entrada**

```text
100
1.1
1
```

**Salida**

```text
Introduce la cantidad que deseas convertir => 
¿Cuantos dolares son un euro? => 

¡Opciones de conversión!
[1] - Dolares a Euros.
[2] - Euros a Dolares.

Introduce una opción => CONVERSIÓN COMPLETA => 100.00$ = 90.91€
```

**Entrada**

```text
50
1.1
2
```

**Salida**

```text
Introduce la cantidad que deseas convertir => 
¿Cuantos dolares son un euro? => 

¡Opciones de conversión!
[1] - Dolares a Euros.
[2] - Euros a Dolares.

Introduce una opción => CONVERSIÓN COMPLETA => 50.00€ = 55.00$
```

**Entrada**

```text
10
1.2
9
```

**Salida**

```text
Introduce la cantidad que deseas convertir => 
¿Cuantos dolares son un euro? => 

¡Opciones de conversión!
[1] - Dolares a Euros.
[2] - Euros a Dolares.

Introduce una opción => ¡Opción no valida! Intentalo de nuevo.
```

(La línea `CONVERSIÓN COMPLETA => …` no lleva salto final en `Done`: es un `printf` sin `%n`.)

---

## E02_TerminadosEn3 (3 puntos)

Lee enteros hasta uno **negativo** que no termine en 3. Cuenta cuántos terminan en 3 (`n % 10 == 3`). El negativo de corte no se cuenta (salvo si termina en 3: entonces se cuenta y el bucle sigue, según `Done`).

### Qué debe hacer el programa

1. En cada vuelta: `Introduce un número => ` y una línea en blanco.
2. Si termina en 3, incrementa el contador.
3. Si es negativo (y no acaba en 3): `¡Fin del bule!` y para.
4. Al final: `¡Un total de N números ingresados acababan en tres!` (`printf`, sin salto final).

### Ejemplos

**Entrada**

```text
13
23
40
-1
```

**Salida**

```text
Introduce un número => 
Introduce un número => 
Introduce un número => 
Introduce un número => 
¡Fin del bule!
¡Un total de 2 números ingresados acababan en tres!
```

**Entrada**

```text
5
-8
```

**Salida**

```text
Introduce un número => 
Introduce un número => 
¡Fin del bule!
¡Un total de 0 números ingresados acababan en tres!
```
---

## E03_AprenderASumar (5 puntos)

Practica N sumas de tres enteros aleatorios entre 10 y 100 (ambos inclusive: `nextInt(91) + 10`). Pierde al llegar a **N/2** errores (división entera).

### Qué debe hacer el programa

1. Pide N entre 2 y 50. Si no: `Error: N debe estar entre 2 y 50.` y termina.
2. Para cada suma: título `Suma k de N:`, pregunta `a + b + c = ? => `, compara la respuesta.
3. Correcto: `Correcto.` · Incorrecto: `Incorrecto. Era S.` y `Errores: e / limite`.
4. Si errores ≥ N/2: `Has perdido: demasiados errores.` y termina.
5. Si completa las N: `Has ganado: completaste las N sumas.`

### Ejemplos

**Entrada**

```text
1
```

**Salida**

```text
¿Cuántas sumas quieres practicar? (2-50) => Error: N debe estar entre 2 y 50.
```

**Entrada** (N = 4 → máx. 2 errores; los sumandos son aleatorios)

```text
4
…respuestas del alumno…
```

**Salida** (forma; `a`, `b`, `c` y totales cambian en cada ejecución)

```text
¿Cuántas sumas quieres practicar? (2-50) => 
Suma 1 de 4:
a + b + c = ? => Correcto.

Suma 2 de 4:
a + b + c = ? => Incorrecto. Era S.
Errores: 1 / 2

Suma 3 de 4:
a + b + c = ? => Incorrecto. Era S.
Errores: 2 / 2
Has perdido: demasiados errores.
```

O, si acierta lo bastante:

```text
¿Cuántas sumas quieres practicar? (2-50) => 
Suma 1 de 4:
…
Suma 4 de 4:
…
Has ganado: completaste las 4 sumas.
```
