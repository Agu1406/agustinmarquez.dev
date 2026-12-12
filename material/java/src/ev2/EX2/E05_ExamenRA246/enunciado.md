# E05 — Examen práctico de la 2.ª evaluación (Galicia · cadenas)

**Módulo:** 0485 · Programación  
**Curso:** CFGS DAM · 1.er curso  
**Origen:** simulacro propio · dificultad CIFP Adolfo Ucha Piñeiro (Galicia)  
**Duración:** 2 h · **Total:** 10 puntos  
**Temas:** String, StringBuilder, métodos estáticos, clase simple, Scanner

En este repo: carpetas `E01_ContarVocales` … `E04_ResumenCodigo`.

---

## Instrucciones

1. Cuatro ejercicios independientes; puntuación junto a cada título.
2. En E1–E3 completas métodos (y en E3 una clase): **devuelven** resultado; no leas ni escribas dentro del método bajo prueba salvo que se diga. Usa `check` donde exista.
3. No cambies nombres de clases, métodos ni parámetros.
4. Sin herencia, JDBC ni librerías externas. Para espacios en bordes de cadena usa `trim` (no `strip`).
5. Donde haya `Scanner`, nómbralo `teclado` y no lo cierres. Evita contadores `i`/`j`/`k`.
6. Si no compila, no puntúa. Entrega aunque esté a medias.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Contar vocales | 2,5 |
| 2. Limpiar con StringBuilder | 2,5 |
| 3. Código de producto | 2,5 |
| 4. Resumen en consola | 2,5 |
| **Total** | **10** |

---

## E01_ContarVocales — Contar vocales (2,5 puntos)

Completa `public static int countVowels(String text)`.

### Reglas

- Cuenta solo **a e i o u**, en mayúscula o minúscula.
- Si `text` es `null`, devuelve **0**.
- No cuentes vocales con tilde ni la `y`.

### Qué debe hacer el programa

1. Implementar `countVowels`.
2. Ejecutar el `main` hasta que las pruebas terminen en `[OK]`.

### Ejemplo de salida

```text
countVowels "Hola" -> 2 [OK]
countVowels "XYZ" -> 0 [OK]
countVowels "" -> 0 [OK]
countVowels null -> 0 [OK]
```

---

## E02_LimpiarBuilder — Limpiar con StringBuilder (2,5 puntos)

Completa `public static String cleanLetters(String text)`.

### Reglas

- Si `text` es `null`, devuelve `""`.
- Construye un `StringBuilder` y **solo** añade letras (`Character.isLetter`).
- Devuelve el texto limpio en **minúsculas** (`toLowerCase` sobre el resultado o al añadir).

### Ejemplo de salida

```text
cleanLetters "A1b!" -> "ab" [OK]
cleanLetters "Hola Mundo" -> "holamundo" [OK]
cleanLetters null -> "" [OK]
```

---

## E03_CodigoProducto — Código de producto (2,5 puntos)

Clase `Codigo` con un único atributo `String value` (paquete, sin `public` en la clase si va en el mismo archivo que `Main`; en el repo puede ir en `Codigo.java`).

### Qué debe hacer

1. Constructor `Codigo(String value)`: si `value` es `null` o, tras `trim`, queda vacío → `IllegalArgumentException` con mensaje `Codigo vacio`.
2. Guarda el valor **ya con trim** y en **mayúsculas**.
3. `toString()` devuelve ese valor.
4. `equals(Object)`: dos códigos son iguales si su valor es el mismo (`equals` de String). `hashCode` coherente con `equals`.

### Ejemplo de salida (pruebas del `main`)

```text
new Codigo(" ab ") -> "AB" [OK]
equals AB / AB -> true [OK]
equals AB / CD -> false [OK]
vacio -> IllegalArgumentException [OK]
```

---

## E04_ResumenCodigo — Resumen en consola (2,5 puntos)

Programa con `Scanner` que:

1. Lee una línea de texto.
2. Muestra `Vocales: N` con `countVowels`.
3. Muestra `Limpio: ` con `cleanLetters`.
4. Lee un código en la línea siguiente; si el constructor lanza, muestra `Codigo no valido`; si no, `Codigo: ` + el código.

Puedes copiar o reutilizar la lógica de E1–E3 en esta carpeta (métodos estáticos en `Main` / clase `Codigo`).

### Ejemplo

**Entrada**

```text
Hola 2!
ab
```

**Salida**

```text
Vocales: 2
Limpio: hola
Codigo: AB
```
