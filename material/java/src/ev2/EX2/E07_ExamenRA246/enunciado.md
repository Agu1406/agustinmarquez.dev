# E07 — Examen práctico de la 2.ª evaluación (Galicia · referencias)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM · 1.er curso  
**Origen:** simulacro propio · dificultad CIFP Adolfo Ucha Piñeiro (Galicia)  
**Duración:** 2 h · **Total:** 10 puntos  
**Temas:** Referencias, alias, `equals` / `==`, arrays de objetos, copias superficial y profunda

En este repo: carpetas `E01_AliasContador` … `E04_MaximoEquipo`.

---

## Instrucciones

1. Duración: 2 horas. Hay **4 ejercicios**; la puntuación va junto a cada título.
2. Completa métodos y clases; el `main` trae pruebas `[OK]` / `[ERRO]`. No cambies nombres ni parámetros.
3. Solo lo de la evaluación: objetos, referencias, arrays. Sin herencia, JDBC ni librerías externas. Para espacios en bordes de cadena usa `trim` (no `strip`).
4. Donde haya `Scanner`, nómbralo `teclado` y no lo cierres. Evita contadores `i`/`j`/`k`.
5. Un programa que no compila no puntúa. Entrega aunque no hayas terminado.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Alias de contador | 2 |
| 2. Igualdad de ficha | 2,5 |
| 3. Copia de equipo | 3 |
| 4. Máximo del equipo | 2,5 |
| **Total** | **10** |

---

## E01_AliasContador — Alias de contador (2 puntos)

Dos variables pueden apuntar al **mismo** objeto. Si una lo modifica, la otra lo ve.

Clase `Contador` con un entero `valor` y método `void suma(int n)` que suma `n` a `valor`.

Completa `public static int trasAlias()`:

1. Crea `a` con valor 0; haz `b = a` (mismo objeto).
2. Llama `a.suma(3)` y después `b.suma(2)`.
3. Devuelve `a.valor` (debe ser **5** por el alias).

### Ejemplo de salida

```text
trasAlias -> 5 [OK]
```

---

## E02_IgualdadFicha — Igualdad de ficha (2,5 puntos)

En el torneo cada ficha tiene un identificador. Dos fichas distintas en memoria pueden representar el mismo id.

Clase `Ficha` con `String id` (se fija en el constructor).

### Qué debe hacer

1. `equals(Object)`: `true` si el otro es `Ficha` con la misma `id` (`equals` de String); `false` si es `null` u otra clase.
2. `hashCode` coherente con `equals`.
3. El `main` comprueba: dos `new Ficha("A1")` distintos → `==` es **false** y `equals` es **true**.

### Ejemplo de salida

```text
== mismo id -> false [OK]
equals mismo id -> true [OK]
```

---

## E03_CopiaEquipo — Copia de equipo (3 puntos)

Al clonar la plantilla del equipo hay que distinguir copia superficial (comparte jugadores) y profunda (jugadores nuevos).

`Jugador` con `String nombre` y `int puntos` (atributos de paquete).

Completa:

- `static Jugador[] copiaSuperficial(Jugador[] origen)` → `Arrays.copyOf` (mismas referencias).
- `static Jugador[] copiaProfunda(Jugador[] origen)` → nuevo array y **nuevo** `Jugador` por cada uno (mismo nombre y puntos).

### Prueba del enunciado

Tras crear un equipo con Ana a 10 puntos: copia superficial y profunda; luego `origen[0].puntos = 99`.

- En la superficial, el jugador sigue viendo **99**.
- En la profunda, sigue viendo **10**.

### Ejemplo de salida

```text
superficial comparte -> true [OK]
profunda aislada -> true [OK]
```

---

## E04_MaximoEquipo — Máximo del equipo (2,5 puntos)

Como en el exame U2, pero ahora el array guarda objetos `Jugador`.

`public static int indiceMaximo(Jugador[] equipo)`:

- Devuelve la posición del mayor `puntos`; si hay empate, la **primera**.
- Si `equipo` es `null` o tiene longitud 0 → **-1**.

### Ejemplo de salida

```text
indiceMaximo [12,25,8] -> 1 [OK]
indiceMaximo vacio -> -1 [OK]
```

(El primer caso usa jugadores con 12, 25 y 8 puntos; el máximo está en la posición 1.)
