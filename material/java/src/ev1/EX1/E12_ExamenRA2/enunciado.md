# E12 — Examen práctico (1.ª evaluación · Modelo A)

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
| 1. El índice de masa corporal | 2 |
| 2. El ticket de la compra | 2,5 |
| 3. Los números capicúa | 2,5 |
| 4. La máquina expendedora | 3 |
| **Total** | **10** |

---

## E01_IndiceMasaCorporal (2 puntos)

El índice de masa corporal (IMC) se calcula dividiendo el peso, en kilos, entre la altura, en metros, elevada al cuadrado.

Categorías: por debajo de **18,5**, `Bajo peso`; de 18,5 a menos de **25**, `Normal`; de 25 a menos de **30**, `Sobrepeso`; **30** o más, `Obesidad`.

### Qué debe hacer el programa

1. Lee el peso y la altura (`double`). Usa `Locale.US` para el punto decimal.
2. Si alguno de los dos es 0 o negativo: `Datos no válidos`.
3. Si no, dos líneas: `IMC: ` (1 decimal, `Locale.US`) y `Categoría: `.

### Ejemplos

```text
70
1.75
```

```text
IMC: 22.9
Categoría: Normal
```

```text
0
1.70
```

```text
Datos no válidos
```

---

## E02_TicketCompra (2,5 puntos)

La caja registra cada línea del ticket: unidades y precio por unidad. Al final calcula el total y, si pasa de **50 €**, aplica un descuento del **10 %**. También indica qué línea ha sido la más cara (unidades × precio); la primera si hay empate.

### Qué debe hacer el programa

1. Lee el número de líneas `n` y, después, `n` pares: unidades (`int`) y precio (`double`, `Locale.US`).
2. Si `n` es 0: `Sin artículos`.
3. Si no: `Artículos: ` (suma de unidades), `Total: ` (con ` €`), `Línea más cara: `. Si el total pasa de 50 €, `Descuento: `. Termina con `A pagar: `. Importes con dos decimales y ` €`.

### Ejemplos

```text
3
2
1.50
1
10.00
4
0.75
```

```text
Artículos: 7
Total: 16.00 €
Línea más cara: 2
A pagar: 16.00 €
```

```text
2
10
4.00
1
25.50
```

```text
Artículos: 11
Total: 65.50 €
Línea más cara: 1
Descuento: 6.55 €
A pagar: 58.95 €
```

```text
0
```

```text
Sin artículos
```

---

## E03_NumerosCapicua (2,5 puntos)

Un número es capicúa si se lee igual de izquierda a derecha que de derecha a izquierda (p. ej. 121). Todos los de una cifra lo son.

Escribe `static int invertir(int n)` (cifras al revés con división entera y resto; sin texto) y `static boolean esCapicua(int n)` que lo use.

### Qué debe hacer el programa

1. Lee dos enteros `a` y `b`.
2. Si `a` es negativo o mayor que `b`: `Intervalo no válido`.
3. Si no, una línea con los capicúas entre `a` y `b` (incluidos), separados por espacio, o `Ninguno`; después `Total: `.

### Ejemplos

```text
100
200
```

```text
101 111 121 131 141 151 161 171 181 191
Total: 10
```

```text
5
15
```

```text
5 6 7 8 9 11
Total: 6
```

```text
10
5
```

```text
Intervalo no válido
```

---

## E04_MaquinaExpendedora (3 puntos)

La máquina solo admite monedas de **200**, **100**, **50**, **20**, **10** y **5** céntimos; cualquier otra la rechaza. Mientras no se ha pagado el precio, el cliente sigue echando monedas y puede cancelar con **0**.

Cuando el dinero echado llega al precio, entrega el producto y devuelve el cambio con el menor número de monedas posible, empezando por las de **100** céntimos (desglose: 100, 50, 20, 10 y 5).

Escribe `static void desglosar(int cambio)` para las líneas del cambio.

### Qué debe hacer el programa

1. Lee el precio en céntimos y, después, monedas hasta pagar o cancelar (`0`).
2. Moneda no válida: `Moneda no válida: ` + valor (no suma) y sigue leyendo.
3. Cancelación: `Operación cancelada. Devolución: ` + echado + ` céntimos`.
4. Si se paga: `Producto entregado`, `Cambio: ` + céntimos, y una línea `N x V` por cada tipo usado en el desglose (solo las que se usen).

### Ejemplos

```text
120
100
50
```

```text
Producto entregado
Cambio: 30 céntimos
1 x 20
1 x 10
```

```text
75
50
3
20
5
```

```text
Moneda no válida: 3
Producto entregado
Cambio: 0 céntimos
```

```text
200
100
0
```

```text
Operación cancelada. Devolución: 100 céntimos
```
