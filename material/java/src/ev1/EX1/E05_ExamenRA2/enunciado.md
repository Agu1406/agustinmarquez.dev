# E05 — Examen práctico (1.ª evaluación)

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
| 1. Calculadora IMC | 3 |
| 2. Múltiplos en un rango | 3,5 |
| 3. Adivina el número | 3,5 |
| **Total** | **10** |

---

## E01_CalculadoraIMC (3 puntos)

IMC = peso / (altura × altura). Categorías: `< 18.5` Bajo peso; `< 25` Normal; `< 30` Sobrepeso; resto Obesidad. Muestra también el IMC casteado a `int`.

### Qué debe hacer el programa

1. Lee peso (kg) y altura (m) como `double`.
2. Calcula IMC y categoría.
3. Tres líneas: `IMC: `, `Categoria: `, `IMC truncado (int): `.

### Ejemplos

**Entrada**

```text
70
1.75
```

**Salida**

```text
Peso (kg) => Altura (m) => IMC: 22.857142857142858
Categoria: Normal
IMC truncado (int): 22
```

**Entrada**

```text
50
1.8
```

**Salida**

```text
Peso (kg) => Altura (m) => IMC: 15.432098765432098
Categoria: Bajo peso
IMC truncado (int): 15
```

**Entrada**

```text
90
1.7
```

**Salida**

```text
Peso (kg) => Altura (m) => IMC: 31.14186851211073
Categoria: Obesidad
IMC truncado (int): 31
```

---

## E02_MultiplosEnRango (3,5 puntos)

Cuenta y suma los múltiplos de un divisor en un intervalo cerrado. Si `inicio > fin`, intercámbialos. Si el divisor es 0: error y fin.

### Qué debe hacer el programa

1. Lee inicio, fin y divisor.
2. Valida divisor ≠ 0: `Error: el divisor no puede ser 0.`
3. Cuenta y suma múltiplos (`%`).
4. `Multiplos encontrados: N` y `Suma de multiplos: S`.

### Ejemplos

**Entrada**

```text
1
10
0
```

**Salida**

```text
Inicio => Fin => Divisor => Error: el divisor no puede ser 0.
```

**Entrada**

```text
1
10
3
```

**Salida**

```text
Inicio => Fin => Divisor => Multiplos encontrados: 3
Suma de multiplos: 18
```

**Entrada**

```text
10
1
2
```

**Salida**

```text
Inicio => Fin => Divisor => Multiplos encontrados: 5
Suma de multiplos: 30
```

(Tras intercambiar: intervalo `[1, 10]`; múltiplos de 2: 2+4+6+8+10 = 30.)

---

## E03_AdivinaNumero (3,5 puntos)

Número secreto aleatorio entre 1 y 50 (inclusive). Máximo **7** intentos.

### Qué debe hacer el programa

1. Anuncia el juego con el texto del ejemplo.
2. En cada intento: `Intento k => `; si acierta `Correcto. Has ganado.` y para; si no, `El secreto es mayor.` / `El secreto es menor.`
3. Si agota los intentos: `Has perdido. El numero era S.`

### Ejemplos

**Entrada** (forma; el secreto es aleatorio)

```text
…hasta 7 enteros…
```

**Salida** (acierto en el intento 3; `S` es el secreto)

```text
He pensado un numero entre 1 y 50. Tienes 7 intentos.
Intento 1 => El secreto es mayor.
Intento 2 => El secreto es menor.
Intento 3 => Correcto. Has ganado.
```

**Salida** (agotados los 7 sin acertar)

```text
He pensado un numero entre 1 y 50. Tienes 7 intentos.
Intento 1 => El secreto es mayor.
…
Intento 7 => El secreto es menor.
Has perdido. El numero era S.
```
