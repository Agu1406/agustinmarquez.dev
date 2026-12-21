# E04 — Examen RA1 / RA3 / RA5 (consola)

Original (estilo 1.ª evaluación típica). Consola. Sin POO, sin listas, sin ficheros. Un script por carpeta.

Origen: Java `ev1/EX1/E04_ExamenRA2`.

---

## E01_FacturaDescuento (3 puntos)

Factura de un servicio:

1. Pide: concepto (`str`), horas (`int`) y precio por hora (`float`).
2. Constante `DESCUENTO = 0.15` (15 % si horas ≥ 10; si no, descuento 0).
3. Calcula subtotal = horas × precio; aplica descuento si corresponde; total = subtotal − descuento.
4. Muestra concepto, horas, subtotal, descuento y total.
5. Muestra el total convertido a `int` con `int()` y comenta por qué puede diferir.

### Ejemplo

**Entrada:**

```text
Reparacion
12
25.5
```

**Salida:**

```text
Concepto => Reparacion
Horas => 12
Precio por hora => 25.5

Concepto: Reparacion
Horas: 12
Subtotal: 306.0
Descuento: 45.9
Total: 260.1
Total truncado (int): 260
```

---

## E02_RegistroEdades (3,5 puntos)

Lee edades (`int`) hasta **-1**:

1. Si la edad es negativa (y no es -1) o mayor que 120: error y vuelve a pedir.
2. Clasifica: Niño `[0,12]`, Adolescente `[13,17]`, Adulto `[18,64]`, Mayor `[65,120]`.
3. Al final: cantidad válida, media (`float`) y cuántos de cada grupo.
4. Si no hay edades válidas, indícalo (no dividas entre 0).

### Ejemplo

**Entrada:**

```text
8
15
30
70
-5
-1
```

**Salida:**

```text
Introduce edades [0-120]. -1 para terminar.
Edad => 8
Edad => 15
Edad => 30
Edad => 70
Edad => -5
Edad no valida. Intentalo de nuevo.
Edad => -1

Edades leidas: 4
Media: 30.75
Ninos: 1
Adolescentes: 1
Adultos: 1
Mayores: 1
```

---

## E03_MenuCajero (3,5 puntos)

Menú con `while True` + `break` (saldo inicial 1000.0):

```text
[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
```

- **1:** muestra el saldo.
- **2:** pide cantidad > 0 y la suma al saldo.
- **3:** pide cantidad > 0; si hay saldo suficiente, resta; si no, mensaje de error.
- **0:** salir. Otra opción: mensaje de error.

### Ejemplo

**Entrada:**

```text
1
2
150
3
50
1
0
```

**Salida:**

```text

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => 1
Saldo: 1000.0

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => 2
Cantidad a ingresar => 150
Nuevo saldo: 1150.0

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => 3
Cantidad a retirar => 50
Nuevo saldo: 1100.0

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => 1
Saldo: 1100.0

[1] Consultar saldo
[2] Ingresar
[3] Retirar
[0] Salir
Opcion => 0
Hasta luego.
```
