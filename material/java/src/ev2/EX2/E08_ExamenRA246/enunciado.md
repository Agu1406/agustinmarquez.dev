# E08 — Examen práctico de la 2.ª evaluación (Galicia · azar y estáticos)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM · 1.er curso  
**Origen:** simulacro propio · dificultad CIFP Adolfo Ucha Piñeiro (Galicia)  
**Duración:** 2 h · **Total:** 10 puntos  
**Temas:** `Random` como parámetro, miembros `static`, encapsulación, `Scanner`

En este repo: carpetas `E01_DadoControlado` … `E04_SimulacionCorta`.

---

## Instrucciones

1. Duración: 2 horas. Hay **4 ejercicios**; la puntuación va junto a cada título.
2. Completa métodos y clases; el `main` trae pruebas. No cambies nombres ni parámetros.
3. Para el dado, **pasa el `Random`** al método (no lo crees dentro): así se puede probar con semilla.
4. Sin herencia, JDBC ni librerías externas. Para espacios en bordes de cadena usa `trim` (no `strip`).
5. Donde haya `Scanner`, nómbralo `teclado` y no lo cierres. Evita contadores `i`/`j`/`k`.
6. Un programa que no compila no puntúa. Entrega aunque no hayas terminado.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Dado controlado | 2,5 |
| 2. Contador de serie | 2 |
| 3. Plaza de garaje | 2,5 |
| 4. Simulación corta | 3 |
| **Total** | **10** |

---

## E01_DadoControlado — Dado controlado (2,5 puntos)

En los juegos de mesa hace falta un dado de seis caras que se pueda probar con una semilla fija.

`public static int rollDie(Random random)`:

- Devuelve un entero de **1 a 6** con la expresión `1 + random.nextInt(6)`.
- No construyas `Random` dentro del método.

El `main` lanza 100 tiradas con `new Random(1)` y comprueba que todas están en 1…6.

### Ejemplo de salida

```text
100 tiradas en 1..6 -> OK
```

---

## E02_ContadorSerie — Contador de serie (2 puntos)

Cada vez que se crea una `Serie`, el contador de clase aumenta (útil para estadísticas del examen).

Clase `Serie` con:

- `private static int creadas`
- Constructor sin parámetros que incrementa `creadas`
- `static int getCreadas()`

### Ejemplo de salida

```text
tras 3 new -> 3 [OK]
```

---

## E03_PlazaGaraje — Plaza de garaje (2,5 puntos)

El garaje solo tiene pisos del 1 al 5. Fuera de ese rango no se admite la plaza.

Clase `Plaza`:

- Constante `public static final int MAX_PISO = 5`
- `private int piso`
- Constructor: si `piso < 1` o `piso > MAX_PISO` → `IllegalArgumentException` con mensaje `Piso no valido`; si no, asigna.
- `getPiso()`

### Ejemplo de salida

```text
piso 3 -> 3 [OK]
piso 9 -> IllegalArgumentException [OK]
```

---

## E04_SimulacionCorta — Simulación corta (3 puntos)

Programa que simula varias tiradas de dado y registra que se ha abierto **una** serie de pruebas.

### Qué debe hacer el programa

1. Lee un entero `n` (1…10): número de tiradas. Si está fuera de rango → `Datos no validos`.
2. Crea **una** `Serie` (para que `Serie.getCreadas()` sea 1).
3. Crea `Random` con semilla fija **`1`** (`new Random(1)`).
4. Suma `n` resultados de `rollDie(random)`.
5. Muestra exactamente:
   - `Suma: ` + total
   - `Series creadas: ` + `Serie.getCreadas()`

### Ejemplo 1 (corregible)

**Entrada**

```text
3
```

**Salida** (con `Random(1)` y `1 + nextInt(6)`)

```text
Suma: 11
Series creadas: 1
```

### Ejemplo 2

**Entrada**

```text
0
```

**Salida**

```text
Datos no validos
```
