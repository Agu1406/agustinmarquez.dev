# E05 — Examen RA1 / RA3 / RA5 (consola)

Original (estilo 1.ª evaluación típica). Consola. Sin POO, sin listas, sin ficheros. Un programa por carpeta.

Origen Java: `ev1/EX1/E05_ExamenRA2`.

---

## E01_CalculadoraIMC (3 puntos)

1. Pide peso en kg (`float`) y altura en metros (`float`) con `input`.
2. IMC = peso / (altura × altura). Usa `float`.
3. Clasifica con `if` / `elif`:
   - IMC < 18.5 → Bajo peso  
   - IMC < 25 → Normal  
   - IMC < 30 → Sobrepeso  
   - resto → Obesidad  
4. Muestra IMC y categoría.
5. Muestra también el IMC convertido a `int` (truncado) y comenta el efecto.

### Ejemplo

**Entrada:**

```text
70
1.75
```

**Salida:**

```text
Peso (kg) => 70
Altura (m) => 1.75
IMC: 22.857142857142858
Categoria: Normal
IMC truncado (int): 22
```

---

## E02_MultiplosEnRango (3,5 puntos)

1. Pide `inicio`, `fin` y `divisor` (enteros). Si `inicio > fin`, intercámbialos.
2. Si `divisor` es 0: error y fin.
3. Cuenta cuántos números del intervalo (incluido) son múltiplos de `divisor` (`%`).
4. Muestra el contador.
5. Además muestra la suma de esos múltiplos.

### Ejemplo

**Entrada:**

```text
1
20
5
```

**Salida:**

```text
Inicio => 1
Fin => 20
Divisor => 5
Multiplos encontrados: 4
Suma de multiplos: 50
```

---

## E03_AdivinaNumero (3,5 puntos)

1. Genera un número secreto aleatorio entre 1 y 50 (ambos inclusive) con `random`.
2. El usuario tiene **7** intentos máximo.
3. En cada intento: pide un entero; si es menor o mayor, indícalo; si acierta, gana y para.
4. Si agota los intentos sin acertar, pierde y muestra el secreto.

### Ejemplo

El secreto es aleatorio; aquí se muestra una partida inventada (secreto = 21).

**Entrada:**

```text
10
30
20
25
21
```

**Salida:**

```text
He pensado un numero entre 1 y 50. Tienes 7 intentos.
Intento 1 => 10
El secreto es mayor.
Intento 2 => 30
El secreto es menor.
Intento 3 => 20
El secreto es mayor.
Intento 4 => 25
El secreto es menor.
Intento 5 => 21
Correcto. Has ganado.
```
