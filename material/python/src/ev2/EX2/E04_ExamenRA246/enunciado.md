# E04 — Examen práctico (2.ª evaluación)

**Módulo:** 0485 Programación · Consola Python  
**Duración:** 2 horas · **Total:** 10 puntos  
**Temas:** ficheros de texto, cadenas, bucles, formato de salida y patrones sencillos.

En este repo cada ejercicio va en su carpeta (`E01_RecuperarDnis` … `E04_CorreosCampus`). Ejecuta cada programa desde la carpeta del ejercicio: el fichero de prueba está ahí.

## Instrucciones

1. Duración: 2 horas. Hay **4 ejercicios**. La puntuación va junto a cada título.
2. Cada ejercicio pide una función y un bloque `if __name__ == "__main__"` que la llama con el fichero de prueba. No pidas datos por teclado.
3. Lee y escribe ficheros de texto con `open` y `with`. La codificación es UTF-8.
4. Puedes usar `re` si el patrón es el núcleo del ejercicio. También puedes resolverlo con bucles y métodos de `str`.
5. La corrección compara el fichero de salida línea a línea, incluidos los espacios de alineación.
6. Entra lo de la 1.ª evaluación más listas, `str` y ficheros. No hace falta POO.
7. Un programa que no ejecuta no puntúa. Entrega aunque no hayas terminado.
8. En el simulacro: sin apuntes ni Internet hasta entregar.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Los DNI del listado | 2 |
| 2. Las palabras con vocal | 2,5 |
| 3. La suma de importes | 2,5 |
| 4. Los correos del campus | 3 |
| **Total** | **10** |

---

## E01_RecuperarDnis — Los DNI del listado (2 puntos)

Secretaría ha pegado en un texto varios DNI, cada uno escrito de una forma. Unos llevan la letra pegada al número, otros un espacio y otros un guion. Hay que dejarlos todos igual y anotar cuántos hubo que retocar.

Un DNI válido en este ejercicio tiene **8 dígitos** y **una letra mayúscula**. La letra puede ir pegada, separada por un espacio o separada por un guion.

### Qué debe hacer el programa

Escribe `recuperar_dnis(origen, destino)`.

1. Lee el fichero `origen` entero.
2. Localiza cada DNI en el orden en que aparece.
3. Normaliza el DNI: 8 dígitos y la letra pegada, sin espacio ni guion.
4. En `destino`, escribe una línea por DNI: el normalizado, dos puntos y el texto tal como estaba en el origen.
5. Después de los DNI, escribe una línea con exactamente diez símbolos `>`.
6. La última línea es `Normalizados:` y el recuento de DNI cuyo texto original no coincidía ya con el normalizado, en un campo de 3 caracteres, luego `, Total:` y el total de DNI encontrados, también en un campo de 3 caracteres.

Si no hay ningún DNI, el fichero de salida solo tiene esas dos últimas líneas, con los dos recuentos a 0.

No compruebes si la letra corresponde al número. Eso no entra en este ejercicio.

### Ejemplo

Fichero `texto_aula.txt`:

```text
Alta 12345678Z y otra 12345678 Z.
Baja con guion: 87654321-X.
Cierre 11111111H. No valen 1234A ni 123456789Z.
```

Fichero `dnis_aula.txt`:

```text
12345678Z:12345678Z
12345678Z:12345678 Z
87654321X:87654321-X
11111111H:11111111H
>>>>>>>>>>
Normalizados:  2, Total:  4
```

Los dos que cambian de forma son `12345678 Z` y `87654321-X`.

---

## E02_PalabrasPatron — Las palabras con vocal (2,5 puntos)

En el tablón del aula hay un texto libre. Se quieren recoger solo las palabras cortas que empiezan y terminan en vocal, para un ejercicio de lectura en voz alta.

Cuenta como palabra una secuencia de **3 a 11 letras minúsculas** sin tilde que **empieza y termina** en `a`, `e`, `i`, `o` o `u`. Las mayúsculas, las tildes y los signos no forman parte de la palabra: cortan la secuencia.

### Qué debe hacer el programa

Escribe `recuperar_palabras(origen, destino)`.

1. Lee `origen`.
2. Recoge las palabras que cumplen el patrón, en el orden de aparición. Una misma palabra puede salir más de una vez.
3. En `destino`, escribe cada palabra en una línea, centrada en un campo de **15** caracteres, rellenando con puntos `.` los huecos.
4. La última línea es `Total caracteres:` y la suma de longitudes de las palabras encontradas, alineada a la derecha en un campo de **8** caracteres.

Si no hay ninguna palabra válida, el fichero de salida solo contiene esa última línea, con el total a 0.

### Ejemplo

Fichero `texto_aula.txt`:

```text
El aula abre ahora.
Una idea clara une el grupo.
eco y ala. Oso no cuenta.
```

Fichero `palabras_aula.txt`:

```text
......aula.....
......abre.....
.....ahora.....
......idea.....
......une......
......eco......
......ala......
Total caracteres:      26
```

`clara` no entra: empieza por consonante. `Oso` no entra: empieza por mayúscula. `El` tampoco: lleva mayúscula y es demasiado corta. `grupo` empieza por consonante.

El centrado es el de `str.center(15, ".")`. Si el relleno no se reparte igual, el punto que sobra queda a la izquierda.

---

## E03_SumaEuros — La suma de importes (2,5 puntos)

Tesorería ha dejado en un texto varios importes escritos a mano. Solo interesan los que están bien formados y no llegan a diez mil euros.

Un importe válido:

- tiene una parte entera de **1 a 4 dígitos**
- lleva una coma y **exactamente dos** decimales
- lleva el símbolo `€` pegado al último decimal
- no está pegado por la izquierda a una letra o a un dígito
- vale como mucho `9999,99€`

### Qué debe hacer el programa

Escribe `calcular_suma(origen, destino)`.

1. Localiza los importes válidos en el orden de aparición.
2. Cambia la coma por un punto y conviértelos a `float`.
3. En `destino`, escribe cada importe como `float` en un campo de **10** caracteres, con dos decimales, y el símbolo `€` pegado.
4. La penúltima línea son exactamente **11** guiones.
5. La última línea es la suma, con el mismo formato de campo y el mismo símbolo.

Si no hay ningún importe válido, el fichero solo tiene la línea de guiones y la suma `0.00€` con el mismo ancho.

### Ejemplo

Fichero `texto_aula.txt`:

```text
La cuota es 12,50€ y el recargo 3,00€.
No cuenta 10000,00€ ni 12,5€ ni 8,00 €.
Pegado: total12,00€ no vale.
Si vale 9999,99€.
```

Fichero `cuentas_aula.txt`:

```text
     12.50€
      3.00€
   9999.99€
-----------
  10015.49€
```

`10000,00€` se pasa del máximo. `12,5€` no tiene dos decimales. `8,00 €` lleva un espacio antes del euro. `total12,00€` está pegado a una palabra.

---

## E04_CorreosCampus — Los correos del campus (3 puntos)

El buzón del aula mezcla avisos y direcciones. Hay que sacar solo los correos del campus y anotar en qué línea aparecieron.

Un correo del campus, en este ejercicio:

- nombre y primer apellido en minúsculas, separados por un punto
- al final del apellido puede haber, o no, una secuencia de dígitos
- después, `@`
- después puede aparecer, o no, `alu.`
- termina en `campus.es`

Ejemplos válidos: `marta.gil@campus.es`, `diego.soto7@alu.campus.es`.

No valen mayúsculas, un solo nombre sin apellido, ni otro dominio.

### Qué debe hacer el programa

Escribe `recuperar_correos(origen, destino)`.

1. Recorre `origen` línea a línea. La primera línea es la **1**.
2. En cada línea, localiza los correos del campus en el orden en que aparecen.
3. En `destino`, escribe una línea por correo: el número de línea, dos puntos y el correo.
4. Si un correo aparece dos veces, se anotan las dos apariciones.
5. Si no hay ninguno, `destino` queda vacío.

### Ejemplo

Fichero `texto_aula.txt`:

```text
Aviso del aula.
Contacto: marta.gil@campus.es y diego.soto7@alu.campus.es
No vale Marta.gil@campus.es ni lucia@campus.es
Otra vez marta.gil@campus.es
```

Fichero `correos_aula.txt`:

```text
2:marta.gil@campus.es
2:diego.soto7@alu.campus.es
4:marta.gil@campus.es
```
