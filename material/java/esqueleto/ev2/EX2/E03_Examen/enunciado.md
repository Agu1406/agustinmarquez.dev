# E03 — Examen práctico de la 2.ª evaluación (Modelo C adaptado)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM / DAW · 1.er curso  
**Duración:** 2 h  
**Puntuación:** 4 ejercicios · 10 puntos  
**Temas:** Arrays, `String`, `ArrayList`, POO (clases, herencia), excepciones básicas y propias.

En este repo cada ejercicio va en su carpeta (`E01_ParkingPlazas` … `E04_VehiculosPeaje`).

**Esquema:** E1–E2 sin POO de dominio; E3–E4 con POO (estilo apuntesdam 2+2), ampliados con excepciones y `ArrayList`.

---

## Instrucciones

- Duración: 2 horas. El examen tiene 4 ejercicios y se puntúa sobre 10; la puntuación de cada uno está junto a su título.
- Cada ejercicio es un programa completo en Java con su clase `Main`. Lee los datos con `Scanner` (nómbralo `teclado`; no lo cierres) en el orden indicado y muestra la salida exactamente con el formato de los ejemplos: se corrige comparando la salida línea a línea. Evita contadores `i`/`j`/`k`; usa nombres descriptivos.
- Puedes usar lo de la 1.ª evaluación, arrays, `String`, `ArrayList`, clases y objetos, herencia y excepciones (`try`/`catch`, `throws`, excepciones propias).
- En los ejercicios de clases, en el aula puedes poner las clases en el mismo archivo sin `public`; en el repo van en archivos aparte.
- El ejercicio 4 usa herencia y clases abstractas (adelanto UT6): no basta con POO básica.
- Un programa que no compila no puntúa. Entrega aunque no hayas terminado.

| Ejercicio | Puntos |
|-----------|--------|
| 1. El parking de plazas | 2 |
| 2. La palabra más frecuente | 2,5 |
| 3. La biblioteca de libros | 2,5 |
| 4. Los vehículos del peaje | 3 |
| **Total** | **10** |

---

## E01_ParkingPlazas — El parking de plazas (2 puntos)

Un parking pequeño tiene 5 filas con 4 plazas cada una. El sistema anota entradas y salidas una a una, y tiene que avisar si la plaza no existe, si ya está ocupada o si ya está libre.

### Tu programa tiene que

- Guarda el parking en una matriz `boolean[5][4]` (`true` = ocupada). Lee operaciones hasta `0 0`: `E f c` entra (ocupa) y `S f c` sale (libera), con fila y columna empezando en 1.
- Los errores de plaza o de estado se modelan con **`IllegalArgumentException`** (mensaje = texto de error). Captura la excepción y muestra `getMessage()`.
- Si la plaza no existe: `Plaza 9-1 no existe`. Si entra en una ocupada: `Plaza 1-1 ya ocupada`. Si sale de una libre: `Plaza 1-1 ya libre`. Si la operación es correcta, no se imprime nada (solo errores y el plano final).
- Al terminar, muestra cada fila con su número y sus plazas (`X` ocupada, `.` libre), como `1 X...`, y después `Libres: ` con cuántas quedan.

### Ejemplo

**Entrada**

```text
E 1 1
E 1 1
S 1 1
S 1 1
E 9 1
E 2 3
0 0
```

**Salida**

```text
Plaza 1-1 ya ocupada
Plaza 1-1 ya libre
Plaza 9-1 no existe
1 ....
2 ..X.
3 ....
4 ....
5 ....
Libres: 19
```

---

## E02_PalabraFrecuente — La palabra más frecuente (2,5 puntos)

Un profesor quiere saber qué palabra se repite más en una lista de respuestas cortas, cuántas veces aparece, cuántas palabras distintas hay y la lista ordenada de esas distintas.

### Tu programa tiene que

- Lee el número de palabras `n` y, después, `n` palabras. Guárdalas en un array.
- Si `n` es negativo, lanza **`IllegalArgumentException`** con mensaje `Cantidad invalida` y, al capturarla, muestra ese mensaje y termina.
- Si al leer `n` el token no es un entero, captura **`InputMismatchException`** y muestra `Cantidad no numerica`.
- Si `n` es 0, muestra `Sin palabras`.
- Si no, muestra cuatro líneas: `Más frecuente: ` (la primera en caso de empate), `Veces: `, `Distintas: ` y `Ordenadas: ` con las palabras distintas ordenadas con `Arrays.sort`, separadas por espacios.

### Ejemplo 1

**Entrada**

```text
5
hola
mundo
hola
java
hola
```

**Salida**

```text
Más frecuente: hola
Veces: 3
Distintas: 3
Ordenadas: hola java mundo
```

### Ejemplo 2

**Entrada**

```text
0
```

**Salida**

```text
Sin palabras
```

---

## E03_BibliotecaLibros — La biblioteca de libros (2,5 puntos)

Una biblioteca escolar presta libros por ISBN. Escribe una clase `Libro` con isbn, título y si está prestado.

### Tu programa tiene que

- Guarda el catálogo en un **`ArrayList<Libro>`** (no un array).
- `void prestar() throws YaPrestadoException` y `void devolver() throws NoPrestadoException` (excepciones **propias**). Buscar por isbn lanza `LibroNoExisteException` si no está.
- Lee el número de libros y, después, una línea por libro: `978A Java` (isbn y título de una palabra). Empiezan libres.
- Lee operaciones hasta `FIN`: `P 978A` presta y `D 978A` devuelve.
- Captura las excepciones propias y muestra su mensaje: `No existe el libro 978C`, `Ya prestado: 978A`, `No estaba prestado: 978B`.
- Al terminar, muestra cada libro con `toString` como `978A Java (libre)` o `(prestado)`, y `Prestados: ` con cuántos siguen prestados.

### Ejemplo

**Entrada**

```text
2
978A Java
978B Python
P 978A
P 978A
D 978B
D 978A
P 978C
FIN
```

**Salida**

```text
Ya prestado: 978A
No estaba prestado: 978B
No existe el libro 978C
978A Java (libre)
978B Python (libre)
Prestados: 0
```

---

## E04_VehiculosPeaje — Los vehículos del peaje (3 puntos)

**Nivel:** herencia y clases abstractas (adelanto UT6).

Un peaje cobra distinto según el tipo de vehículo: el coche paga 1 € por eje; la moto, 1,50 € fijos; el camión, 1,20 € por eje y, si tiene 4 ejes o más, 2 € extra.

Escribe una clase abstracta `Vehiculo` con la matrícula, los ejes, un método abstracto `double importe()` y otro `String tipo()`, y una subclase para cada tipo. El programa guarda todos en un **`ArrayList<Vehiculo>`**.

### Tu programa tiene que

- Lee el número de vehículos `n` y, después, `n` líneas: `C 1234ABC 2` (coche), `M 9999ZZZ 2` (moto) o `T 5555TRK 4` (camión).
- Si el tipo no es `C`/`M`/`T`, o la matrícula está vacía, o los ejes son menores que 1, lanza la excepción propia **`TipoInvalidoException`**, captura y muestra el mensaje; ese vehículo no se añade a la lista.
- Muestra una línea por vehículo válido, `1234ABC (coche): 2.00 €`, con el tipo `coche`, `moto` o `camion`.
- Termina con `Total: ` y `Mayor peaje: ` (el primero si hay empate).

### Ejemplo

**Entrada**

```text
3
C 1234ABC 2
M 9999ZZZ 2
T 5555TRK 4
```

**Salida**

```text
1234ABC (coche): 2.00 €
9999ZZZ (moto): 1.50 €
5555TRK (camion): 6.80 €
Total: 10.30 €
Mayor peaje: 5555TRK
```
