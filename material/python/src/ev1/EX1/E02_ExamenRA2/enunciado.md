# E02 — Examen RA1 / RA3 / RA5

Consola. Sin POO, sin ficheros ni GUI. Un script por carpeta de ejercicio.

Origen: Java `ev1/EX1/E02_ExamenRA2`.

---

## E01_ConversorTemperatura (3 puntos)

1. Fórmulas:  
   F = C × 9 / 5 + 32  
   C = (F − 32) × 5 / 9
2. Pide un valor `float` y la escala de origen (`C` o `F`).
3. Si la escala no es válida, error y fin.
4. Muestra el resultado en la otra escala.
5. Muestra también el resultado convertido a `int` con `int()` y comenta el efecto.

Usa `9.0` / `5.0` para no truncar en la división.

### Ejemplo

**Entrada:**

```text
25
C
```

**Salida:**

```text
Temperatura => 25
Escala de origen (C/F) => C
25.0 °C equivalen a 77.0 °F
Valor truncado (int): 77
```

---

## E02_CajeroAparcamiento (3,5 puntos)

Tarifa: **0,05 €/minuto**, mínimo **1,00 €**.

1. Pide minutos (`int` ≥ 0). Si es negativo, error y fin.
2. Calcula el cobro (mínimo 1 € si el bruto es menor).
3. Pregunta si tiene bono (`S`/`N`). Si sí, 10 % de descuento.
4. Muestra: minutos, cobro sin descuento, descuento y total.

### Ejemplo

**Entrada:**

```text
20
S
```

**Salida:**

```text
Minutos estacionados => 20
¿Tiene bono? (S/N) => S

Minutos: 20
Cobro sin descuento: 1.0
Descuento: 0.1
Total a pagar: 0.9
```

---

## E03_EntrenamientoNumerico (3,5 puntos)

Menú con `while True` + `break` hasta salir:

```text
[1] Contar pares en un rango
[2] Factorial
[3] Media de positivos (centinela 0)
[0] Salir
```

- **1:** pide inicio y fin; si inicio > fin, intercámbialos. Cuenta pares en el intervalo (incluido).
- **2:** pide n ≥ 0; calcula factorial (`0! = 1`).
- **3:** lee positivos hasta 0; ignora negativos. Muestra la media (o aviso si no hubo).
- **0:** salir. Otra opción: mensaje de error.

### Ejemplo

**Entrada:**

```text
1
1
10
2
5
0
```

**Salida:**

```text

¡Menú del programa!
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
[0] - Salir
Introduce una opción => 1
Inicio => 1
Fin => 10
Pares en [1, 10]: 5

¡Menú del programa!
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
[0] - Salir
Introduce una opción => 2
n => 5
5! = 120

¡Menú del programa!
[1] - Contar pares en un rango
[2] - Factorial de un natural
[3] - Media de positivos (centinela 0)
[0] - Salir
Introduce una opción => 0
Saliendo...
```
