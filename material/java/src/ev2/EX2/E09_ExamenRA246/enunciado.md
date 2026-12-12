# E09 — Examen práctico de la 2.ª evaluación (Modelo A)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM / DAW · 1.er curso  
**Duración:** 2 h  
**Puntuación:** 4 ejercicios · 10 puntos  
**Temas:** Fundamentos, Introducción a Java, Condicionales, Bucles, Métodos, Arrays, Strings, Clases y Objetos, Herencia.

En este repo cada ejercicio va en su carpeta (`E01_NotasGrupo` … `E04_NominasEmpresa`).

---

## Instrucciones

- Duración: 2 horas. El examen tiene 4 ejercicios y se puntúa sobre 10; la puntuación de cada uno está junto a su título.
- Cada ejercicio es un programa completo en Java con su clase `Main`. Lee los datos con `Scanner` (nómbralo `teclado`; no lo cierres) en el orden indicado y muestra la salida exactamente con el formato de los ejemplos: se corrige comparando la salida línea a línea. Evita contadores `i`/`j`/`k`; usa nombres descriptivos.
- Solo puedes usar lo visto en los temas de la evaluación: todo lo de la 1.ª evaluación, arrays y matrices, `String`, clases y objetos, y herencia. En los ejercicios de clases, escribe las clases en el mismo archivo, sin `public`, antes o después de `Main` (en el repo pueden ir en archivos aparte por claridad).
- El ejercicio 4 usa herencia y clases abstractas (nivel UT6 / 3.ª evaluación): no basta con POO básica de UT5.
- Un programa que no compila no puntúa. Entrega aunque no hayas terminado: cuenta cada prueba superada, también las ocultas.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Las notas del grupo | 2 |
| 2. La contraseña segura | 2,5 |
| 3. La cuenta del banco | 2,5 |
| 4. Las nóminas de la empresa | 3 |
| **Total** | **10** |

---

## E01_NotasGrupo — Las notas del grupo (2 puntos)

Al terminar la evaluación, la tutora quiere un resumen de las notas de su grupo: la media, la nota más alta y la más baja, cuántos alumnos han quedado por encima de la media y todas las notas de menor a mayor.

### Tu programa tiene que

- Lee el número de alumnos `n` y, después, `n` notas enteras de 0 a 10. Guárdalas en un array.
- Si `n` es 0, muestra `Sin notas`.
- Si no, muestra cinco líneas: `Media: ` con un decimal (`Locale.US`), `Máxima: `, `Mínima: `, `Por encima de la media: ` (estrictamente mayor) y `Ordenadas: ` con las notas separadas por espacios.

### Ejemplo 1

**Entrada**

```text
5
7
3
9
6
5
```

**Salida**

```text
Media: 6.0
Máxima: 9
Mínima: 3
Por encima de la media: 2
Ordenadas: 3 5 6 7 9
```

### Ejemplo 2

**Entrada**

```text
0
```

**Salida**

```text
Sin notas
```

---

## E02_ContrasenaSegura — La contraseña segura (2,5 puntos)

El formulario de registro de una aplicación comprueba la contraseña antes de aceptarla. Una contraseña es segura si tiene al menos 8 caracteres, alguna letra mayúscula, alguna minúscula, algún número y ningún espacio.

Si no lo es, el formulario explica qué le falta, regla por regla, para que el usuario la arregle.

### Tu programa tiene que

- Lee la contraseña con `nextLine` (puede tener espacios).
- Si cumple todas las reglas, muestra `Contraseña segura`.
- Si no, muestra `Contraseña débil:` y, en este orden, una línea por cada regla que no cumple: `- Tiene menos de 8 caracteres`, `- Le falta una mayúscula`, `- Le falta una minúscula`, `- Le falta un número`, `- Tiene espacios`.
- Recorre la contraseña carácter a carácter con `charAt` y usa los métodos de `Character`.

### Ejemplo 1

**Entrada**

```text
Hola1234
```

**Salida**

```text
Contraseña segura
```

### Ejemplo 2

**Entrada**

```text
hola mundo
```

**Salida**

```text
Contraseña débil:
- Le falta una mayúscula
- Le falta un número
- Tiene espacios
```

---

## E03_CuentaBanco — La cuenta del banco (2,5 puntos)

Una entidad bancaria pequeña quiere un prototipo de su aplicación de cuentas. Escribe una clase `Cuenta` con el titular y el saldo (privados), un constructor que recibe el titular y deja el saldo a 0, y los métodos `void ingresar(double cantidad)`, `boolean retirar(double cantidad)` (devuelve `false` y no hace nada si no hay saldo suficiente) y `toString()`.

El programa principal recibe las operaciones de un día y las aplica sobre una cuenta.

### Tu programa tiene que

- Lee el titular con `nextLine` y, después, operaciones hasta `FIN`: `I 100` para ingresar y `R 30` para retirar (cantidades con `Locale.US`).
- Si la cantidad no es mayor que 0, muestra `Cantidad no válida`.
- Si no, muestra `Ingreso: 100.00 €`, `Retirada: 30.00 €` o, si no hay saldo, `Saldo insuficiente: quedan 70.00 €`.
- Al llegar a `FIN`, muestra la cuenta con su `toString`: `Ana López: 70.00 €`.

### Ejemplo

**Entrada**

```text
Ana López
I 100
R 30
R 500
FIN
```

**Salida**

```text
Ingreso: 100.00 €
Retirada: 30.00 €
Saldo insuficiente: quedan 70.00 €
Ana López: 70.00 €
```

---

## E04_NominasEmpresa — Las nóminas de la empresa (3 puntos)

**Nivel:** herencia y clases abstractas (UT6 / 3.ª evaluación).

Una empresa tiene tres tipos de empleados y cada uno cobra de una forma: el fijo cobra su sueldo base; el de por horas, cada hora a su precio y, a partir de la hora 160 del mes, las horas extra a 1,5 veces el precio; el comercial, su sueldo base más un 5 % de lo que ha vendido.

Escribe una clase abstracta `Empleado` con el nombre, un método abstracto `double salario()` y otro `String tipo()`, y una subclase para cada tipo de empleado. El programa guarda todos los empleados en un array de `Empleado` y los trata por igual gracias al polimorfismo.

### Tu programa tiene que

- Lee el número de empleados `n` y, después, `n` líneas: `F Ana 1500` (fijo y sueldo), `H Luis 170 10` (por horas, horas y precio) o `C Eva 1200 8000` (comercial, sueldo y ventas). Los nombres son de una palabra; los números, con `Locale.US`.
- Muestra una línea por empleado, `Ana (fijo): 1500.00 €`, con el tipo `fijo`, `por horas` o `comercial`.
- Termina con `Total: ` con la suma de los salarios y `Mayor salario: ` con el nombre del que más cobra (el primero si hay empate).

### Ejemplo

**Entrada**

```text
3
F Ana 1500
H Luis 170 10
C Eva 1200 8000
```

**Salida**

```text
Ana (fijo): 1500.00 €
Luis (por horas): 1750.00 €
Eva (comercial): 1600.00 €
Total: 4850.00 €
Mayor salario: Luis
```
