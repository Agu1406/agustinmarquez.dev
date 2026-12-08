# E06 — Examen práctico (1.ª evaluación)

**Fuente:** original (no Apuntes DAM)  
**Módulo:** 0485 Programación · Consola Java  
**Duración:** 2 horas · **Total:** 10 puntos

## Instrucciones

1. Duración: 2 horas. Hay **3 ejercicios**; la puntuación va junto a cada título.
2. Cada ejercicio es un programa completo con clase `Main`. Lee con `Scanner` **en el orden indicado** y muestra la salida **exactamente** como en los ejemplos.
3. Solo lo visto en la evaluación: variables, operadores, entrada/salida, condicionales y bucles (recorrido de `String` con `charAt` en el menú). No hacen falta arrays ni POO.
4. Un programa que no compila no puntúa. Entrega aunque no hayas terminado.
5. En el simulacro: sin apuntes ni Internet hasta entregar.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Nómina simple | 3 |
| 2. Suma hasta un límite | 3,5 |
| 3. Menú de estadísticas | 3,5 |
| **Total** | **10** |

---

## E01_NominaSimple (3 puntos)

Nómina con IRPF **0.15**. Las horas por encima de 40 se pagan a **1.5** × precio hora. Muestra el neto casteado a `int`.

### Qué debe hacer el programa

1. Lee nombre (`String`), horas (`int`) y precio hora (`double`).
2. Calcula bruto (normal + extras), retención y neto.
3. Tras línea en blanco: nombre, bruto, retención, neto y neto truncado.

### Ejemplos

**Entrada**

```text
Ana
40
10
```

**Salida**

```text
Nombre => Horas trabajadas => Precio hora => 
Nombre: Ana
Bruto: 400.0
Retencion IRPF: 60.0
Neto: 340.0
Neto truncado (int): 340
```

**Entrada**

```text
Luis
45
10
```

**Salida**

```text
Nombre => Horas trabajadas => Precio hora => 
Nombre: Luis
Bruto: 475.0
Retencion IRPF: 71.25
Neto: 403.75
Neto truncado (int): 403
```

---

## E02_SumaHastaLimite (3,5 puntos)

Lee un límite positivo y va sumando enteros hasta que la suma **alcance o supere** el límite (el número que lo cruza cuenta).

### Qué debe hacer el programa

1. Lee el límite. Si ≤ 0: `Error: el limite debe ser positivo.` y termina.
2. Mientras la suma sea menor que el límite, pide `Numero => ` y acumula.
3. Muestra suma final, cuántos números se leyeron y si se igualó o se superó el límite.

### Ejemplos

**Entrada**

```text
0
```

**Salida**

```text
Limite positivo => Error: el limite debe ser positivo.
```

**Entrada**

```text
10
4
6
```

**Salida**

```text
Limite positivo => Numero => Numero => Suma final: 10
Numeros leidos: 2
Se igualo el limite exactamente.
```

**Entrada**

```text
10
4
7
```

**Salida**

```text
Limite positivo => Numero => Numero => Suma final: 11
Numeros leidos: 2
Se supero el limite.
```

---

## E03_MenuEstadisticas (3,5 puntos)

Menú `do-while` hasta salir.

### Qué debe hacer el programa

1. Muestra el menú del ejemplo y lee `Opcion => `.
2. **1:** N > 0; lee N enteros; `Maximo: …`. Si N ≤ 0: `N debe ser mayor que 0.`
3. **2:** lee una palabra (`next`); cuenta vocales `aeiou`/`AEIOU` con `charAt`; `Vocales: N`.
4. **3:** pide n y muestra la tabla del 1 al 12 (`n x i = …`).
5. **0:** `Hasta luego.` · otra: `Opcion no valida.`

### Ejemplos

**Entrada**

```text
1
3
9
2
15
2
Casa
3
4
0
```

**Salida**

```text

[1] Maximo de N enteros
[2] Contar vocales de una palabra
[3] Tabla del n (1 al 12)
[0] Salir
Opcion => N => Numero 1 => Numero 2 => Numero 3 => Maximo: 15

[1] Maximo de N enteros
[2] Contar vocales de una palabra
[3] Tabla del n (1 al 12)
[0] Salir
Opcion => Palabra => Vocales: 2

[1] Maximo de N enteros
[2] Contar vocales de una palabra
[3] Tabla del n (1 al 12)
[0] Salir
Opcion => n => 4 x 1 = 4
4 x 2 = 8
4 x 3 = 12
4 x 4 = 16
4 x 5 = 20
4 x 6 = 24
4 x 7 = 28
4 x 8 = 32
4 x 9 = 36
4 x 10 = 40
4 x 11 = 44
4 x 12 = 48

[1] Maximo de N enteros
[2] Contar vocales de una palabra
[3] Tabla del n (1 al 12)
[0] Salir
Opcion => Hasta luego.
```
