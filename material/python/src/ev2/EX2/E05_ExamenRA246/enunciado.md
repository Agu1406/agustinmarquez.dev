# E05 — Examen práctico (2.ª evaluación)

**Módulo:** 0485 Programación · Consola Python  
**Duración:** 2 horas · **Total:** 10 puntos  
**Temas:** ficheros de texto, cadenas, listas, diccionarios y validación.

En este repo cada ejercicio va en su carpeta (`E01_FiltrarCorreos` … `E03_AsignaturasPorDni`). Ejecuta cada programa desde la carpeta del ejercicio.

## Instrucciones

1. Duración: 2 horas. Hay **3 ejercicios**. La puntuación va junto a cada título.
2. Cada ejercicio pide una función y un bloque `if __name__ == "__main__"` que la llama con los ficheros de prueba. No pidas datos por teclado.
3. Lee y escribe ficheros de texto con `open` y `with`. La codificación es UTF-8.
4. Puedes usar `re` cuando el patrón sea el núcleo del ejercicio. También puedes resolverlo con bucles y métodos de `str`.
5. La corrección compara los ficheros de salida línea a línea. En el ejercicio 2 también se mira la lista que devuelve la función.
6. Entra lo de la 1.ª evaluación más listas, diccionarios, `str` y ficheros. No hace falta POO.
7. Un programa que no ejecuta no puntúa. Entrega aunque no hayas terminado.
8. En el simulacro: sin apuntes ni Internet hasta entregar.

| Ejercicio | Puntos |
|-----------|--------|
| 1. El filtro de correos | 2,5 |
| 2. Los campos de la plantilla | 3 |
| 3. Las asignaturas de cada DNI | 4,5 |
| **Total** | **10** |

---

## E01_FiltrarCorreos — El filtro de correos (2,5 puntos)

El aula ha recibido una lista de correos, uno por línea. Algunas direcciones están mal escritas. Hay que separar las correctas de las incorrectas, sin cambiar el orden.

Una dirección correcta tiene la forma `usuario@dominio.extension`:

- `usuario` y `dominio` son uno o más bloques separados por puntos
- cada bloque tiene una o más letras minúsculas, dígitos o guion bajo
- `extension` tiene entre 2 y 5 letras minúsculas

Ejemplo válido: `ana_lopez@correo.es`.

No valen mayúsculas, bloques vacíos, dos arrobas ni una extensión de una sola letra.

### Qué debe hacer el programa

Escribe `filtrar_correos(origen, buenos, malos)`.

1. Lee `origen` línea a línea. Quita el salto de línea. No recortes espacios: una línea con espacios no es una dirección correcta.
2. Si la línea cumple el formato, escríbela en `buenos`.
3. Si no, escríbela en `malos`.
4. Conserva el orden de `origen` en los dos ficheros.
5. Una línea vacía va a `malos`.

### Ejemplo

Fichero `emails_aula.txt`:

```text
ana_lopez@correo.es
mal@@correo.es
luis.perez@aula.centro.es
sin.arroba.es
eva@dominio.c
ok_user.12@mail.info
punto.@correo.es
```

Fichero `buenos_aula.txt`:

```text
ana_lopez@correo.es
luis.perez@aula.centro.es
ok_user.12@mail.info
```

Fichero `malos_aula.txt`:

```text
mal@@correo.es
sin.arroba.es
eva@dominio.c
punto.@correo.es
```

---

## E02_CamposEmbebidos — Los campos de la plantilla (3 puntos)

El tablón del aula usa plantillas con huecos. Cada hueco se escribe `{{variable}}`. El nombre de la variable solo puede tener letras, dígitos y guion bajo.

Hay que generar el aviso final y avisar de los huecos que no tienen valor.

### Qué debe hacer el programa

Escribe `sustituir_campos(origen, valores, destino)`.

1. Lee el texto de `origen`.
2. Sustituye cada `{{variable}}` por `valores[variable]`, convertido a texto con `str`.
3. Si la variable no está en el diccionario, deja el hueco tal cual y apunta el nombre de la variable.
4. Escribe el texto resultante en `destino`.
5. Si todas las variables tenían valor, devuelve `None`.
6. Si faltaba alguna, devuelve la lista de nombres que faltaban, sin repetir y en el orden de la primera aparición.

Un texto `{{ }}` o `{{nombre-aula}}` no es un hueco válido: se deja igual y no entra en la lista de errores.

### Ejemplo

Fichero `texto_aula.txt`:

```text
Hola {{nombre}}, el aula {{aula}} abre a las {{hora}}.
Si falta {{premio}}, se queda el hueco de {{premio}}.
```

Diccionario:

```python
{"nombre": "Marta", "aula": "B2", "hora": "09:00"}
```

Fichero `aviso_aula.txt`:

```text
Hola Marta, el aula B2 abre a las 09:00.
Si falta {{premio}}, se queda el hueco de {{premio}}.
```

La función devuelve `["premio"]`.

Si el diccionario también trae `"premio": "cuaderno"`, el segundo párrafo queda `Si falta cuaderno, se queda el hueco de cuaderno.` y la función devuelve `None`.

---

## E03_AsignaturasPorDni — Las asignaturas de cada DNI (4,5 puntos)

Secretaría tiene los datos del grupo en `datos_aula.py` y una lista de DNI en un fichero. Hay que escribir, para cada DNI correcto y conocido, el nombre del alumno y sus asignaturas.

La constante `DATOS` es una tupla de tres diccionarios:

1. Asignaturas: código -> `(nombre, semestre, creditos, dni_matriculados, codigos_examen)`.
2. Estudiantes: DNI -> `(nombre, codigos_asignatura, codigos_examen)`.
3. Exámenes: no hace falta leerlos en este ejercicio.

Un DNI de este ejercicio tiene 8 dígitos y una letra de `TRWAGMYFPDXBNJZSQVHLCKE`, siempre en mayúscula. La letra puede ir pegada, con un espacio o con un guion. La letra tiene que corresponder al número: resto de dividir el número entre 23, usado como índice de esa cadena.

### Qué debe hacer el programa

Escribe `asignaturas_por_dni(datos, origen, destino)`.

1. Lee cada línea de `origen` y quita espacios de los extremos.
2. Si el DNI no tiene el formato o la letra no cuadra, no escribas nada para esa línea.
3. Normaliza el DNI a 8 dígitos y la letra pegada.
4. Si el DNI no está en el diccionario de estudiantes, no escribas nada.
5. Si está, escribe una línea con el nombre y, separados por punto y coma, los nombres de las asignaturas en las que está matriculado.
6. Ordena los nombres de asignatura alfabéticamente.
7. Si el alumno no tiene ninguna asignatura, la línea contiene solo su nombre.
8. Conserva el orden de los DNI del fichero. Un DNI repetido y correcto vuelve a generar su línea.

Ayuda: separa la comprobación del formato y la de la letra en funciones auxiliares.

### Ejemplo

Con los datos de `datos_aula.py` y este `dnis_aula.txt`:

```text
12345678 Z
87654321-X
11111111H
12345678A
22222222J
33333333P
no-es-dni
```

`informe_aula.txt` queda:

```text
Marta Gil;Bases de datos;Redes
Iker Soto;Redes
Nora Paz
Leo Marin;Programacion
```

`12345678A` tiene la letra mal. `33333333P` es un DNI bien formado, pero no está en el grupo. `no-es-dni` no tiene formato. Nora Paz está en el grupo y no tiene asignaturas.
