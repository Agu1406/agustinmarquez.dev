# E06 — Examen práctico de la 2.ª evaluación (Galicia · clases)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM · 1.er curso  
**Origen:** simulacro propio · dificultad CIFP Adolfo Ucha Piñeiro (Galicia)  
**Duración:** 2 h · **Total:** 10 puntos  
**Temas:** Clases, constructores, `toString`, encapsulación, excepciones ligeras, array + contador

En este repo: carpetas `E01_Producto` … `E04_ActaAlmacen`.

---

## Instrucciones

1. Duración: 2 horas. Hay **4 ejercicios**; la puntuación va junto a cada título.
2. En E1–E3 completas clases y métodos; el `main` trae pruebas con `[OK]` / `[ERRO]`. No cambies nombres de clases, métodos ni parámetros.
3. Solo lo de la evaluación: clases y objetos, encapsulación, arrays, `Scanner`. Sin herencia, JDBC ni librerías externas. `IllegalArgumentException` solo donde se pida. Para espacios en bordes de cadena usa `trim` (no `strip`).
4. Donde haya `Scanner`, nómbralo `teclado` y no lo cierres. Evita contadores `i`/`j`/`k`.
5. Un programa que no compila no puntúa. Entrega aunque no hayas terminado: cada ejercicio se corrige aparte.
6. Cada ejercicio es independiente (puedes redefinir `Producto` en cada carpeta).

| Ejercicio | Puntos |
|-----------|--------|
| 1. Producto | 2 |
| 2. Precio válido | 2,5 |
| 3. Pedido urgente | 3 |
| 4. Acta de almacén | 2,5 |
| **Total** | **10** |

---

## E01_Producto — Producto (2 puntos)

Una tienda quiere imprimir cada artículo siempre igual: nombre y precio con dos decimales.

Clase `Producto` con `nombre` (String) y `precio` (double).

### Qué debe hacer

1. Constructor `Producto(String nombre, double precio)` que guarda los valores tal cual (la validación llega en E2).
2. `toString()` → `nombre:X.XX` con **2 decimales** y punto decimal (`Locale.US`), p. ej. `Pan:1.50`.

### Ejemplo de salida

```text
toString Pan 1.5 -> "Pan:1.50" [OK]
```

---

## E02_PrecioValido — Precio válido (2,5 puntos)

El almacén no admite precios negativos ni nombres vacíos. Redefine `Producto` encapsulado en esta carpeta.

### Qué debe hacer

1. Atributos **private**.
2. `setPrecio(double precio)`: si `precio < 0` lanza `IllegalArgumentException` con mensaje `Precio negativo`; si no, asigna.
3. El constructor usa `setPrecio` (o la misma regla) y no acepta `nombre` `null` ni vacío tras `trim` (mensaje `Nombre vacio`).
4. Getters `getNombre()` y `getPrecio()`.

### Ejemplo de salida

```text
ok 2.0 -> 2.0 [OK]
negativo -> IllegalArgumentException [OK]
```

---

## E03_PedidoUrgente — Pedido urgente (3 puntos)

Un pedido admite como máximo **5** líneas. Hay que saber cuántas hay y cuál es la más cara (si empatan, la primera).

Clase `Pedido` con array interno `Producto[] lineas` de capacidad **5** y contador `count`.

### Métodos

- `boolean add(Producto p)`: si `p` es `null` o el array está lleno → `false`; si no, guarda y `true`.
- `Producto masCaro()`: el de mayor `getPrecio()`; empate → el **primero**; si `count == 0` → `null`.
- `int size()` → `count`.

### Ejemplo de salida

```text
add x3 -> size 3 [OK]
masCaro -> Leche [OK]
```

(Con Pan 1.50, Leche 2.00 y Huevos 2.00, el más caro es Leche: mismo precio que Huevos pero aparece antes.)

---

## E04_ActaAlmacen — Acta de almacén (2,5 puntos)

Programa con `Scanner` que imprime el inventario del día y señala el más caro.

### Qué debe hacer el programa

1. Lee un entero `n` (1…5): cuántos productos. Si está fuera de rango → `Datos no validos`.
2. Por cada uno: una línea con el nombre y, en la siguiente, el precio (`nextDouble`).
3. Si el nombre queda vacío tras `trim` o el precio es negativo → `Datos no validos` y termina.
4. Si no: una línea por producto con `toString` (`Nombre:X.XX`), luego `Mas caro: ` + nombre del más caro (empate → el primero).

### Ejemplo 1

**Entrada**

```text
2
Pan
1.5
Leche
2.0
```

**Salida**

```text
Pan:1.50
Leche:2.00
Mas caro: Leche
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
