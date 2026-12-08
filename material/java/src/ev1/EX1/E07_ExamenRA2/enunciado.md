# E07 — Examen práctico (1.ª evaluación · Modelo B)

**Fuente:** Apuntes DAM (permiso) · https://apuntesdam.com/subject/programacion/examen-practico  
**Módulo:** 0485 Programación · Consola Java  
**Duración:** 2 horas · **Total:** 10 puntos

## Instrucciones

1. Duración: 2 horas. Hay **4 ejercicios**; la puntuación va junto a cada título.
2. Cada ejercicio es un programa completo con clase `Main`. Lee con `Scanner` **en el orden indicado** y muestra la salida **exactamente** como en los ejemplos.
3. Solo lo visto en la evaluación: variables, operadores, entrada/salida, condicionales, bucles y **métodos**. No hacen falta arrays ni métodos de `String`.
4. Un programa que no compila no puntúa. Entrega aunque no hayas terminado.
5. En el simulacro: sin apuntes ni Internet hasta entregar.

| Ejercicio | Puntos |
|-----------|--------|
| 1. La factura de la luz | 2 |
| 2. El contador de pasos | 2,5 |
| 3. Simplificar fracciones | 2,5 |
| 4. El día del año | 3 |
| **Total** | **10** |

---

## E01_FacturaLuz (2 puntos)

Una comercializadora eléctrica cobra la energía por tramos de consumo mensual: los primeros **100 kWh** a **0,12 €/kWh**, los siguientes hasta **300 kWh** a **0,15 €/kWh** y el resto a **0,20 €/kWh**. Además, cobra la potencia contratada a **1,20 €** por cada kW.

Sobre la suma de energía y potencia se aplica un **IVA del 21 %**.

### Qué debe hacer el programa

1. Lee dos enteros: los kWh consumidos y los kW de potencia contratada.
2. Si los kWh son negativos o la potencia no es mayor que 0: `Datos no válidos`.
3. Si no, cuatro líneas con dos decimales y `Locale.US`: `Energía: `, `Potencia: `, `IVA: ` y `Total: ` (con ` €`).

### Ejemplos

```text
80
3
```

```text
Energía: 9.60 €
Potencia: 3.60 €
IVA: 2.77 €
Total: 15.97 €
```

```text
400
6
```

```text
Energía: 62.00 €
Potencia: 7.20 €
IVA: 14.53 €
Total: 83.73 €
```

```text
-1
5
```

```text
Datos no válidos
```

---

## E02_ContadorPasos (2,5 puntos)

Una pulsera de actividad guarda los pasos de cada día de la semana. La aplicación muestra un resumen semanal y celebra los días activos, en los que se **superan** los **10.000** pasos.

También destaca la **racha más larga**: el mayor número de días activos seguidos. Un día con exactamente 10.000 pasos **no** es activo.

### Qué debe hacer el programa

1. Lee los pasos de los **7** días de la semana (siete enteros).
2. Muestra cuatro líneas: `Media: ` (1 decimal, `Locale.US`, con ` pasos`), `Días activos: `, `Mejor día: D (P pasos)` (día del 1 al 7; el primero si hay empate) y `Racha más larga: `.

### Ejemplos

```text
8000
12000
11000
9000
15000
10000
10500
```

```text
Media: 10785.7 pasos
Días activos: 4
Mejor día: 5 (15000 pasos)
Racha más larga: 2
```

---

## E03_SimplificarFracciones (2,5 puntos)

Para simplificar fracciones hace falta el máximo común divisor (MCD) del numerador y el denominador (algoritmo de Euclides) y el mínimo común múltiplo (MCM): `a · b / mcd(a, b)`.

Escribe `static int mcd(int a, int b)` y `static int mcm(int a, int b)` y úsalos desde `main`.

### Qué debe hacer el programa

1. Lee el numerador (positivo) y el denominador.
2. Si el denominador es 0: `El denominador no puede ser 0.`
3. Si no, tres líneas: `MCD: `, `MCM: ` y la fracción simplificada (`12/18 = 2/3`). Si el denominador simplificado es 1, solo el entero (`9/3 = 3`).

### Ejemplos

```text
12
18
```

```text
MCD: 6
MCM: 36
12/18 = 2/3
```

```text
9
3
```

```text
MCD: 3
MCM: 9
9/3 = 3
```

```text
5
0
```

```text
El denominador no puede ser 0.
```

---

## E04_DiaDelAno (3 puntos)

El 1 de enero es el día 1 y el 31 de diciembre, el 365 (o el 366 en un año bisiesto). Un año es bisiesto si es múltiplo de 4 y no de 100, salvo que sea múltiplo de 400.

Escribe `static boolean esBisiesto(int anio)` y `static int diasDelMes(int mes, int anio)`. Con ellos, calcula qué día del año es una fecha y cuántos faltan para que acabe.

### Qué debe hacer el programa

1. Lee tres enteros: día, mes y año.
2. Si la fecha no existe (mes fuera de 1 a 12, o día fuera de los días de ese mes): `Fecha no válida`.
3. Si existe: `Día del año: ` y `Días hasta fin de año: `.

### Ejemplos

```text
15
3
2024
```

```text
Día del año: 75
Días hasta fin de año: 291
```

```text
29
2
2023
```

```text
Fecha no válida
```
