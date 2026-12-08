# E04 — Examen práctico (1.ª evaluación)

**Fuente:** original (no Apuntes DAM)  
**Módulo:** 0485 Programación · Consola Java  
**Duración:** 2 horas · **Total:** 10 puntos

## Instrucciones

1. Duración: 2 horas. Hay **3 ejercicios**; la puntuación va junto a cada título.
2. Cada ejercicio es un programa completo con clase `Main`. Lee con `Scanner` **en el orden indicado** y muestra la salida **exactamente** como en los ejemplos.
3. Solo lo visto en la evaluación: variables, operadores, entrada/salida, condicionales y bucles. No hacen falta arrays ni POO.
4. Un programa que no compila no puntúa. Entrega aunque no hayas terminado.
5. En el simulacro: sin apuntes ni Internet hasta entregar.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Factura con descuento | 3 |
| 2. Registro de edades | 3,5 |
| 3. Menú de cajero | 3,5 |
| **Total** | **10** |

---

## E01_FacturaDescuento (3 puntos)

Factura de un servicio. Constante `DESCUENTO = 0.15` (15 % si horas ≥ 10; si no, importe de descuento 0). Subtotal = horas × precio; total = subtotal − descuento. Muestra también el total casteado a `int`.

### Qué debe hacer el programa

1. Lee concepto (`String`), horas (`int`) y precio por hora (`double`).
2. Calcula subtotal, descuento y total.
3. Tras línea en blanco, imprime el resumen del ejemplo.

### Ejemplos

**Entrada**

```text
Consultoria
10
20
```

**Salida**

```text
Concepto => Horas => Precio por hora => 
Concepto: Consultoria
Horas: 10
Subtotal: 200.0
Descuento: 30.0
Total: 170.0
Total truncado (int): 170
```

**Entrada**

```text
Soporte
5
20
```

**Salida**

```text
Concepto => Horas => Precio por hora => 
Concepto: Soporte
Horas: 5
Subtotal: 100.0
Descuento: 0.0
Total: 100.0
Total truncado (int): 100
```

---

## E02_RegistroEdades (3,5 puntos)

Lee edades hasta **-1**. Si la edad es negativa (y no es -1) o mayor que 120: error y vuelve a pedir. Clasifica: Niño `[0,12]`, Adolescente `[13,17]`, Adulto `[18,64]`, Mayor `[65,120]`.

### Qué debe hacer el programa

1. Anuncia el rango; pide cada edad con `Edad => ` (`print`).
2. Acumula cantidad, suma y contadores (etiquetas sin tilde: `Ninos`, `Edades leidas`, …).
3. Sin edades válidas: `No se introdujo ninguna edad valida.`
4. Si las hay: cantidad, media y los cuatro grupos.

### Ejemplos

**Entrada**

```text
-1
```

**Salida**

```text
Introduce edades [0-120]. -1 para terminar.
Edad => 
No se introdujo ninguna edad valida.
```

**Entrada**

```text
8
15
30
70
130
-5
25
-1
```

**Salida**

```text
Introduce edades [0-120]. -1 para terminar.
Edad => Edad => Edad => Edad => Edad => Edad no valida. Intentalo de nuevo.
Edad => Edad no valida. Intentalo de nuevo.
Edad => Edad => 
Edades leidas: 5
Media: 29.6
Ninos: 1
Adolescentes: 1
Adultos: 2
Mayores: 1
```

(`Media: 29.6` = `(8 + 15 + 30 + 70 + 25) / 5`.)

---

## E03_MenuCajero (3,5 puntos)

Menú `do-while` con saldo inicial **1000.0**.

### Qué debe hacer el programa

1. Muestra el menú y lee la opción (`Opcion => ` con `print`).
2. **1:** `Saldo: …`
3. **2:** cantidad > 0 → suma y `Nuevo saldo: …`; si no: `La cantidad debe ser mayor que 0.`
4. **3:** cantidad ≤ 0 → error; si cantidad > saldo → `Saldo insuficiente.`; si no, resta y muestra nuevo saldo.
5. **0:** `Hasta luego.` · otra: `Opcion no valida.`

### Ejemplos

**Entrada**

```text
1
2
50
3
20
3
2000
0
```

**Salida**

```text

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => Saldo: 1000.0

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => Cantidad a ingresar => Nuevo saldo: 1050.0

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => Cantidad a retirar => Nuevo saldo: 1030.0

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => Cantidad a retirar => Saldo insuficiente.

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => Hasta luego.
```
