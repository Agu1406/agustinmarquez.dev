# E12 — Examen práctico de la 2.ª evaluación (Modelo D)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM / DAW · 1.er curso  
**Duración:** 2 h  
**Puntuación:** 4 ejercicios · 10 puntos  
**Temas:** Fundamentos, Introducción a Java, Condicionales, Bucles, Métodos, Arrays, Strings, Clases y Objetos, Herencia.

En este repo cada ejercicio va en su carpeta (`E01_TemperaturasSala` … `E04_EntradasMuseo`).

---

## Instrucciones

- Duración: 2 horas. El examen tiene 4 ejercicios y se puntúa sobre 10; la puntuación de cada uno está junto a su título.
- Cada ejercicio es un programa completo en Java con su clase `Main`. Lee los datos con `Scanner` (nómbralo `teclado`; no lo cierres) en el orden indicado y muestra la salida exactamente con el formato de los ejemplos: se corrige comparando la salida línea a línea. Evita contadores `i`/`j`/`k`; usa nombres descriptivos.
- Solo puedes usar lo visto en los temas de la evaluación: todo lo de la 1.ª evaluación, arrays y matrices, `String`, clases y objetos, y herencia. En los ejercicios de clases, escribe las clases en el mismo archivo, sin `public`, antes o después de `Main` (en el repo pueden ir en archivos aparte por claridad).
- El ejercicio 4 usa herencia y clases abstractas (nivel UT6 / 3.ª evaluación): no basta con POO básica de UT5.
- Un programa que no compila no puntúa. Entrega aunque no hayas terminado: cuenta cada prueba superada, también las ocultas.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Las temperaturas de la sala | 2 |
| 2. El validador de clave | 2,5 |
| 3. El carrito de la compra | 2,5 |
| 4. Las entradas del museo | 3 |
| **Total** | **10** |

---

## E01_TemperaturasSala — Las temperaturas de la sala (2 puntos)

Una sala de ensayos tiene 3 sensores que registran la temperatura de cada día de la semana. El técnico quiere la media de cada sensor, dónde estuvo la máxima y cuántas lecturas bajaron de 18,0 °C.

### Tu programa tiene que

- Guarda las lecturas en una matriz `double[3][7]` (sensor × día) con `Locale.US`. Lee 21 valores en ese orden (sensor 1 los 7 días, luego sensor 2, luego sensor 3).
- Muestra `Media sensor 1: `, `Media sensor 2: ` y `Media sensor 3: ` con un decimal.
- Muestra `Máxima: 22.5 en sensor 2 día 2` (índices empezando en 1; si hay empate, la primera aparición).
- Muestra `Días bajo 18.0: ` con cuántas celdas son estrictamente menores que 18,0.

### Ejemplo

**Entrada**

```text
20.0 19.0 18.0 17.0 16.0 15.0 14.0
21.0 22.5 20.0 19.0 18.5 18.0 17.5
19.0 18.0 17.0 16.0 15.0 14.0 13.0
```

**Salida**

```text
Media sensor 1: 17.0
Media sensor 2: 19.5
Media sensor 3: 16.0
Máxima: 22.5 en sensor 2 día 2
Días bajo 18.0: 10
```

---

## E02_ValidadorClave — El validador de clave (2,5 puntos)

Un panel de administración exige claves fuertes con reglas distintas a las de un registro normal: al menos 10 caracteres, algún dígito, algún símbolo de entre `@#$%&`, ninguna vocal (`a e i o u` en mayúscula o minúscula) y ningún espacio.

### Tu programa tiene que

- Lee la clave con `nextLine`.
- Si cumple todas las reglas, muestra `Clave válida`.
- Si no, muestra `Clave inválida:` y, en este orden, una línea por cada regla que falle: `- Tiene menos de 10 caracteres`, `- Le falta un dígito`, `- Le falta un símbolo @#$%&`, `- Tiene vocales`, `- Tiene espacios`.
- Recorre la clave con `charAt` y usa `Character`.

### Ejemplo 1

**Entrada**

```text
Str0ng#Key
```

**Salida**

```text
Clave inválida:
- Tiene vocales
```

### Ejemplo 2

**Entrada**

```text
Xk7#mnpqrs
```

**Salida**

```text
Clave válida
```

### Ejemplo 3

**Entrada**

```text
abc 1
```

**Salida**

```text
Clave inválida:
- Tiene menos de 10 caracteres
- Le falta un símbolo @#$%&
- Tiene vocales
- Tiene espacios
```

---

## E03_CarritoCompra — El carrito de la compra (2,5 puntos)

Una tienda online mantiene un carrito. Escribe una clase `Articulo` con código, precio y unidades, los métodos `void sumar(int unidades)`, `boolean quitar(int unidades)` (false si no hay bastantes) y `double total()` (precio × unidades).

### Tu programa tiene que

- Lee el número de artículos y, después, una línea por artículo: `A1 3.50 2` (código, precio con `Locale.US`, unidades).
- Lee operaciones hasta `FIN`: `+ A1 1` suma unidades y `- B2 1` quita unidades.
- Si el código no existe, muestra `No existe el artículo C3`. Si no hay unidades suficientes al quitar, `Unidades insuficientes de B2 (quedan 1)`.
- Al terminar, muestra cada artículo como `A1: 3 · 10.50 €` y `Ticket: ` con la suma de totales.

### Ejemplo

**Entrada**

```text
2
A1 3.50 2
B2 1.00 1
+ A1 1
- B2 2
- B2 1
+ C3 1
FIN
```

**Salida**

```text
Unidades insuficientes de B2 (quedan 1)
No existe el artículo C3
A1: 3 · 10.50 €
B2: 0 · 0.00 €
Ticket: 10.50 €
```

---

## E04_EntradasMuseo — Las entradas del museo (3 puntos)

**Nivel:** herencia y clases abstractas (UT6 / 3.ª evaluación).

Un museo vende tres tipos de entrada: general a 12 €; estudiante a 7 €; familia a 10 € por persona si van 3 o más miembros, y si van menos de 3 cobra como una sola entrada general (12 €).

Escribe una clase abstracta `Entrada` con el nombre, un método abstracto `double importe()` y otro `String tipo()`, y una subclase para cada tipo. El programa guarda todas en un array de `Entrada`.

### Tu programa tiene que

- Lee el número de entradas `n` y, después, `n` líneas: `G Ana`, `E Luis` o `F Marta 4` (familia lleva el número de miembros).
- Muestra una línea por entrada, `Ana (general): 12.00 €`, con el tipo `general`, `estudiante` o `familia`.
- Termina con `Total: ` y `Más cara: ` (el primero si hay empate).

### Ejemplo

**Entrada**

```text
4
G Ana
E Luis
F Marta 4
F Pepe 2
```

**Salida**

```text
Ana (general): 12.00 €
Luis (estudiante): 7.00 €
Marta (familia): 40.00 €
Pepe (familia): 12.00 €
Total: 71.00 €
Más cara: Marta
```
