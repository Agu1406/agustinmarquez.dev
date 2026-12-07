# E13 — Examen práctico (1.ª evaluación · Galicia U2)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM · 1.er curso  
**Origen:** CIFP Adolfo Ucha Piñeiro (Galicia) · exame práctico U2 (torneo de videojuegos)  
**Duración:** ~2 h 35 min (ventana del centro) · **Total:** 10 puntos  
**Temas:** Condicionales, bucles, métodos, arrays, `Scanner`, `printf`

En este repo cada ejercicio va en su carpeta (`E01_PremioPartida` … `E04_ActaPartido`), con `Main.java` (pendiente) y `Done.java` (resuelto).  
Práctica de centro (ficheros `U2E*_usuario.java` y PDF):  
`ev1/ut2_controlflujometodos/u05repaso/practicas/galiciacifprodolfouchapineiroexameu2torneovideoxogos/`  
(`galicia-cifprodolfouchapineiro-exame-u2-practico.pdf`).

---

## Instrucciones

1. Hay **4 ejercicios independientes**; puedes hacerlos en cualquier orden. La puntuación va junto a cada título.
2. En E1–E3 completas un método estático: **devuelve** el resultado; no leas del teclado ni escribas en pantalla dentro de ese método. El `main` ya trae (o pide) pruebas con `check`.
3. No cambies los nombres de las clases ni de los métodos ni sus parámetros.
4. Solo lo visto en la unidad: variables, operadores, condicionales, bucles, métodos, arrays y entrada/salida. No hace falta POO con clases propias ni `Math` en E2.
5. Un programa que no compila no puntúa. Entrega aunque no hayas terminado: cada ejercicio se corrige aparte.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Premio de una partida | 3,5 |
| 2. Rondas de un torneo | 1,5 |
| 3. El jugador con más puntos | 2 |
| 4. El acta de un partido | 3 |
| **Total** | **10** |

---

## E01_PremioPartida — Premio de una partida (3,5 puntos)

Al terminar una partida, el jugador gana monedas según los puntos y su nivel.

Completa `public static int reward(int points, String level)`.

### Reglas

- `points` debe estar entre **0 y 999** (ambos inclusive). Si es negativo o mayor que 999, o si el nivel no es uno de los tres válidos, devuelve **`-1`**.
- Premio **base** por tramos (cada tramo incluye los extremos):

| Puntos | Premio base |
|--------|-------------|
| 0 … 99 | 10 |
| 100 … 499 | 25 |
| 500 … 999 | 60 |

- Extra según `level` (compara con `equals`):
  - `"bronce"` → 0
  - `"prata"` → 5
  - `"ouro"` → 15
- Resultado: base + extra. Ejemplo: `reward(250, "prata")` → `30`.

### Qué debe hacer el programa

1. Implementar `reward` como arriba.
2. El `main` trae tres `check`. **Añade otras dos** calculadas a mano:
   - 100 puntos y `"bronce"` (esperado `25`)
   - 1000 puntos y `"ouro"` (esperado `-1`)
3. Al ejecutar, las **cinco** líneas deben terminar en `[OK]`.

### Ejemplo de salida (tras completar)

```text
reward 50 "bronce" -> 10 [OK]
reward 250 "prata" -> 30 [OK]
reward 700 "ouro" -> 75 [OK]
reward 100 "bronce" -> 25 [OK]
reward 1000 "ouro" -> -1 [OK]
```

---

## E02_RondasTorneo — Rondas de un torneo (1,5 puntos)

Torneo por eliminatorias: en cada ronda se enfrentan por parejas y pasa la mitad, hasta quedar uno.

Completa `public static int rounds(int players)`.

### Reglas

- `players` es siempre una potencia de 2: 1, 2, 4, 8, 16…
- Devuelve cuántas rondas hacen falta. Ejemplos: `rounds(8)` → `3`; `rounds(1)` → `0`.
- **Obligatorio un bucle** que haga una iteración por ronda. Sin fórmula cerrada y sin `Math` (u otros métodos de otras clases): si no hay bucle, no puntúa.

### Qué debe hacer el programa

1. Implementar `rounds` con un bucle.
2. Ejecutar el `main` hasta que las cuatro líneas terminen en `[OK]`.

### Ejemplo de salida

```text
rounds 8 -> 3 [OK]
rounds 2 -> 1 [OK]
rounds 1 -> 0 [OK]
rounds 64 -> 6 [OK]
```

---

## E03_MaximoAnotador — El jugador con más puntos (2 puntos)

El array `points` guarda los puntos de cada jugador del equipo (`points[0]` es el primero).

Completa `public static int topScorer(int[] points)` y su JavaDoc (`@param`, `@return`).

### Reglas

- Devuelve la **posición** (desde 0) del máximo, no los puntos.
- Si el máximo se repite, la **primera** aparición (`>` en la comparación, no `>=`).
- El array tiene al menos un elemento; no hace falta tratar el vacío.
- Ejemplos: `{12, 25, 8}` → `1`; `{30, 5, 30}` → `0`.

### Qué debe hacer el programa

1. Implementar `topScorer` y documentarlo.
2. Ejecutar el `main` hasta que las tres líneas terminen en `[OK]`.

### Ejemplo de salida

```text
topScorer [12, 25, 8] -> 1 [OK]
topScorer [30, 5, 30] -> 0 [OK]
topScorer [7] -> 0 [OK]
```

---

## E04_ActaPartido — El acta de un partido (3 puntos)

`readInt` ya viene hecho: muestra la pregunta, repite hasta leer un entero en el intervalo y lo devuelve.

Escribe el `main` que lea los puntos del equipo e imprima el acta.

### Qué debe hacer el programa

1. Leer con `readInt` el número de jugadores (**1…6**) con la pregunta `Jugadores: `.
2. Leer con `readInt` los puntos de cada uno (**0…60**) con `Puntos 1: `, `Puntos 2: `, … y guardarlos en un array.
3. Una línea en blanco y la cabecera `Jugador  Puntos` (**dos espacios** entre las palabras).
4. Una línea por jugador: número desde 1 alineado a la derecha en **7** caracteres, puntos en **8**. Si hizo **más de 20** puntos, la línea termina con un espacio y un asterisco (` *`).
5. Total del equipo: `Total: 45 puntos` (sin alinear con las columnas).

### Ejemplo

**Entrada** (respuestas válidas)

```text
3
12
25
8
```

**Salida** (tras las preguntas)

```text
Jugadores: 3
Puntos 1: 12
Puntos 2: 25
Puntos 3: 8

Jugador  Puntos
      1      12
      2      25 *
      3       8
Total: 45 puntos
```

(El formato de columnas es el de `printf` con `%7d` y `%8d`; consulta `Formatter` en la documentación de Java si lo necesitas.)
