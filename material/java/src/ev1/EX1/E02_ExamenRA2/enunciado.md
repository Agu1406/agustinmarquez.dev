# E02 — Examen práctico (1.ª evaluación)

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
| 1. Conversor de temperatura | 3 |
| 2. Cajero de aparcamiento | 3,5 |
| 3. Entrenamiento numérico | 3,5 |
| **Total** | **10** |

---

## E01_ConversorTemperatura (3 puntos)

Convierte entre Celsius y Fahrenheit.

Fórmulas (usa `9.0` / `5.0` para no truncar):

- F = C × 9.0 / 5.0 + 32  
- C = (F − 32) × 5.0 / 9.0  

### Qué debe hacer el programa

1. Lee un `double` y la escala de origen (`C`/`c` o `F`/`f`).
2. Si la escala no es válida: `Escala no válida. Usa C o F.` y termina.
3. Si no: `temperatura °X equivalen a resultado °Y` y `Valor truncado (int): …`.

### Ejemplos

**Entrada**

```text
100
C
```

**Salida**

```text
Temperatura => Escala de origen (C/F) => 100.0 °C equivalen a 212.0 °F
Valor truncado (int): 212
```

**Entrada**

```text
32
F
```

**Salida**

```text
Temperatura => Escala de origen (C/F) => 32.0 °F equivalen a 0.0 °C
Valor truncado (int): 0
```

**Entrada**

```text
10
X
```

**Salida**

```text
Temperatura => Escala de origen (C/F) => Escala no válida. Usa C o F.
```

---

## E02_CajeroAparcamiento (3,5 puntos)

Tarifa **0,05 €/minuto**, mínimo **1,00 €**. Con bono (`S`/`s`), 10 % de descuento sobre el cobro (ya con mínimo).

### Qué debe hacer el programa

1. Lee minutos (`int`). Si son negativos: `Error: los minutos no pueden ser negativos.` y no pide bono.
2. Si no: calcula cobro (mínimo 1 € si el bruto es menor), pregunta el bono, aplica descuento si corresponde.
3. Tras línea en blanco: minutos, cobro sin descuento, descuento y total.

### Ejemplos

**Entrada**

```text
-3
```

**Salida**

```text
Minutos estacionados => Error: los minutos no pueden ser negativos.
```

**Entrada**

```text
10
N
```

**Salida**

```text
Minutos estacionados => ¿Tiene bono? (S/N) => 
Minutos: 10
Cobro sin descuento: 1.0
Descuento: 0.0
Total a pagar: 1.0
```

**Entrada**

```text
40
S
```

**Salida**

```text
Minutos estacionados => ¿Tiene bono? (S/N) => 
Minutos: 40
Cobro sin descuento: 2.0
Descuento: 0.2
Total a pagar: 1.8
```

---

## E03_EntrenamientoNumerico (3,5 puntos)

Menú `do-while` hasta salir.

### Qué debe hacer el programa

1. Muestra el menú del ejemplo y lee la opción.
2. **1:** pide inicio y fin; si inicio > fin, intercámbialos. Cuenta pares en el intervalo cerrado. `Pares en [a, b]: N`
3. **2:** pide n ≥ 0; factorial en `long` (`0! = 1`). Si n < 0: `Error: n debe ser >= 0.`
4. **3:** lee positivos hasta 0; ignora negativos con `Se ignoran los negativos.`; media o `No hubo números positivos.`
5. **0:** `Saliendo...` · otra: `Opción no válida.`

### Ejemplos

**Entrada**

```text
1
5
1
0
```

**Salida**

```text

¡Menú del programa!
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
[0] - Salir
Introduce una opción => Inicio => Fin => Pares en [1, 5]: 2

¡Menú del programa!
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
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
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
[0] - Salir
Introduce una opción => n => 5! = 120

¡Menú del programa!
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
[0] - Salir
Introduce una opción => Saliendo...
```

**Entrada**

```text
3
4
-2
6
0
0
```

**Salida**

```text

¡Menú del programa!
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
[0] - Salir
Introduce una opción => Introduce positivos. 0 para terminar.
Número => Número => Se ignoran los negativos.
Número => Número => Media: 5.0

¡Menú del programa!
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
[0] - Salir
Introduce una opción => Saliendo...
```
