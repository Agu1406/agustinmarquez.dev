# E01 — Examen práctico de la 2.ª evaluación (Modelo B)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM / DAW · 1.er curso  
**Duración:** 2 h  
**Puntuación:** 4 ejercicios · 10 puntos  
**Temas:** Fundamentos, Introducción a Java, Condicionales, Bucles, Métodos, Arrays, Strings, Clases y Objetos, Herencia.

En este repo cada ejercicio va en su carpeta (`E01_ButacasCine` … `E04_SociosGimnasio`).

---

## Instrucciones

- Duración: 2 horas. El examen tiene 4 ejercicios y se puntúa sobre 10; la puntuación de cada uno está junto a su título.
- Cada ejercicio es un programa completo en Java con su clase `Main`. Lee los datos con `Scanner` (nómbralo `teclado`; no lo cierres) en el orden indicado y muestra la salida exactamente con el formato de los ejemplos: se corrige comparando la salida línea a línea. Evita contadores `i`/`j`/`k`; usa nombres descriptivos.
- Solo puedes usar lo visto en los temas de la evaluación: todo lo de la 1.ª evaluación, arrays y matrices, `String`, clases y objetos, y herencia. En los ejercicios de clases, escribe las clases en el mismo archivo, sin `public`, antes o después de `Main` (en el repo pueden ir en archivos aparte por claridad).
- El ejercicio 4 usa herencia y clases abstractas (nivel UT6 / 3.ª evaluación): no basta con POO básica de UT5.
- Un programa que no compila no puntúa. Entrega aunque no hayas terminado: cuenta cada prueba superada, también las ocultas.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Las butacas del cine | 2 |
| 2. El cifrado César | 2,5 |
| 3. El inventario de la tienda | 2,5 |
| 4. Los socios del gimnasio | 3 |
| **Total** | **10** |

---

## E01_ButacasCine — Las butacas del cine (2 puntos)

Un cine de barrio tiene una sala pequeña de 4 filas con 6 butacas cada una. La taquilla anota las reservas una a una, y el programa tiene que avisar si alguien pide una butaca que no existe o que ya está ocupada.

### Tu programa tiene que

- Guarda la sala en una matriz `boolean[4][6]`. Lee reservas `fila butaca` (empezando en 1) hasta `0 0`.
- Comprueba si existe con `sala.length` y `sala[0].length` (no escribas a ojo `4` ni `6` en el `if` ni en los bucles del plano). Misma idea para el contador inicial de libres (`sala.length * sala[0].length`).
- Si la butaca no existe, muestra `Butaca 5-1 no existe`; si ya está ocupada, `Butaca 1-3 ya ocupada`. Si no, se reserva sin mostrar nada.
- Al terminar, muestra cada fila con su número y sus butacas (`X` ocupada, `.` libre), como `1 ..X...`, y después `Libres: ` con cuántas quedan.

### Ejemplo

**Entrada**

```text
1 3
2 3
1 3
5 1
0 0
```

**Salida**

```text
Butaca 1-3 ya ocupada
Butaca 5-1 no existe
1 ..X...
2 ..X...
3 ......
4 ......
Libres: 22
```

---

## E02_CifradoCesar — El cifrado César (2,5 puntos)

Julio César protegía sus mensajes desplazando cada letra un número fijo de posiciones en el alfabeto: con un desplazamiento de 3, la A se escribe D, la B se escribe E y, al llegar al final, la Z vuelve al principio y se escribe C.

Escribe un programa que cifre un mensaje así. Solo cambian las letras del alfabeto inglés, de la a a la z, en mayúscula o en minúscula; la ñ, las vocales con tilde, los números y los signos se quedan igual.

### Tu programa tiene que

- Lee el desplazamiento (un entero, que puede ser negativo o mayor que 26) y, en la línea siguiente, el mensaje.
- Muestra `Cifrado: ` con el mensaje cifrado y `Letras cambiadas: ` con cuántas letras se han desplazado.
- Una mayúscula sigue siendo mayúscula y una minúscula, minúscula.

### Ejemplo 1

**Entrada**

```text
3
Hola, mundo
```

**Salida**

```text
Cifrado: Krod, pxqgr
Letras cambiadas: 9
```

### Ejemplo 2

**Entrada**

```text
-1
ABC xyz
```

**Salida**

```text
Cifrado: ZAB wxy
Letras cambiadas: 6
```

---

## E03_InventarioTienda — El inventario de la tienda (2,5 puntos)

Una ferretería quiere controlar el almacén. Escribe una clase `Producto` con su código, su precio y sus unidades en stock, y los métodos `boolean vender(int unidades)` (no vende si no hay bastantes), `void reponer(int unidades)` y `double valor()`, que es el stock por el precio.

El programa carga los productos en un array y aplica las ventas y reposiciones del día.

### Tu programa tiene que

- Lee el número de productos y, después, una línea por producto: `A1 2.50 10` (código, precio con `Locale.US` y stock).
- Lee operaciones hasta `FIN`: `V A1 3` para vender y `R B2 10` para reponer.
- Si el código no existe, muestra `No existe el producto C3`. Si no hay stock suficiente para una venta, `Stock insuficiente de B2 (quedan 5)`.
- Al terminar, muestra cada producto como `A1: 7 unidades · 17.50 €` y, al final, `Valor total: ` con la suma.

### Ejemplo

**Entrada**

```text
2
A1 2.50 10
B2 1.20 5
V A1 3
V B2 6
R B2 10
V C3 1
FIN
```

**Salida**

```text
Stock insuficiente de B2 (quedan 5)
No existe el producto C3
A1: 7 unidades · 17.50 €
B2: 15 unidades · 18.00 €
Valor total: 35.50 €
```

---

## E04_SociosGimnasio — Los socios del gimnasio (3 puntos)

**Nivel:** herencia y clases abstractas (UT6 / 3.ª evaluación).

Un gimnasio cobra a sus socios por meses según su modalidad: el básico paga 25 € al mes; el premium, 40 € al mes, pero si se apunta 12 meses o más tiene un 10 % de descuento sobre el total; el estudiante paga 18 € al mes durante como máximo 10 meses, y los meses que pasan de 10, a precio de básico.

Escribe una clase abstracta `Socio` con el nombre, los meses, un método abstracto `double importe()` y otro `String modalidad()`, y una subclase para cada modalidad.

### Tu programa tiene que

- Lee el número de socios `n` y, después, `n` líneas como `B Ana 3`, `P Luis 12` o `E Eva 12` (modalidad, nombre de una palabra y meses).
- Muestra una línea por socio, `Ana (básico, 3 meses): 75.00 €`, con la modalidad `básico`, `premium` o `estudiante`, y `1 mes` en singular.
- Termina con `Total: ` y `Socio que más paga: ` (el primero si hay empate).

### Ejemplo

**Entrada**

```text
3
B Ana 3
P Luis 12
E Eva 12
```

**Salida**

```text
Ana (básico, 3 meses): 75.00 €
Luis (premium, 12 meses): 432.00 €
Eva (estudiante, 12 meses): 230.00 €
Total: 737.00 €
Socio que más paga: Luis
```
