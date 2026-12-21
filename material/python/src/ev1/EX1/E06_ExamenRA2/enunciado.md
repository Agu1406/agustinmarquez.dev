# E06 — Examen RA1 / RA3 / RA5 (consola)

Original (estilo 1.ª evaluación típica). Consola. Sin POO, sin listas, sin ficheros. Un programa por carpeta.

Origen Java: `ev1/EX1/E06_ExamenRA2`.

---

## E01_NominaSimple (3 puntos)

1. Pide nombre (`str`), horas trabajadas (`int`) y precio hora (`float`).
2. Constantes: `IRPF = 0.15`. Las horas > 40 se pagan al **1.5** del precio hora (extras).
3. Calcula: pago bruto (normal + extras), retención IRPF, neto = bruto − retención.
4. Muestra nombre, bruto, retención y neto.
5. Muestra el neto convertido a `int` (truncado) con comentario.

### Ejemplo

**Entrada:**

```text
Ana
45
12.5
```

**Salida:**

```text
Nombre => Ana
Horas trabajadas => 45
Precio hora => 12.5

Nombre: Ana
Bruto: 593.75
Retencion IRPF: 89.0625
Neto: 504.6875
Neto truncado (int): 504
```

---

## E02_SumaHastaLimite (3,5 puntos)

1. Pide un límite positivo (`int`). Si ≤ 0: error y fin.
2. Lee enteros uno a uno y ve sumándolos.
3. Para cuando la suma **alcance o supere** el límite (el número que lo supera sí cuenta).
4. Muestra: suma final, cuántos números se leyeron y si se superó el límite o se igualó exactamente.

### Ejemplo

**Entrada:**

```text
20
5
8
10
```

**Salida:**

```text
Limite positivo => 20
Numero => 5
Numero => 8
Numero => 10
Suma final: 23
Numeros leidos: 3
Se supero el limite.
```

---

## E03_MenuEstadisticas (3,5 puntos)

Menú con `while True` (equivalente a do-while):

```text
[1] Máximo de N enteros
[2] Contar vocales de una palabra
[3] Tabla del n (1 al 12)
[0] Salir
```

- **1:** pide N > 0; lee N enteros; muestra el máximo.
- **2:** pide una palabra (`str`); cuenta cuántas vocales aeiou/AEIOU tiene (recorre con `for` carácter a carácter).
- **3:** pide n y muestra `n x i = resultado` del 1 al 12.
- **0:** salir. Otra: error.

### Ejemplo

**Entrada:**

```text
1
3
4
9
2
2
Casa
0
```

**Salida:**

```text

[1] Maximo de N enteros
[2] Contar vocales de una palabra
[3] Tabla del n (1 al 12)
[0] Salir
Opcion => 1
N => 3
Numero 1 => 4
Numero 2 => 9
Numero 3 => 2
Maximo: 9

[1] Maximo de N enteros
[2] Contar vocales de una palabra
[3] Tabla del n (1 al 12)
[0] Salir
Opcion => 2
Palabra => Casa
Vocales: 2

[1] Maximo de N enteros
[2] Contar vocales de una palabra
[3] Tabla del n (1 al 12)
[0] Salir
Opcion => 0
Hasta luego.
```
