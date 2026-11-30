# E01 — Examen 3.ª evaluación (Modelo A) — estilo Apuntes DAM

Adaptado con permiso de [apuntesdam.com](https://apuntesdam.com/subject/programacion/examen-practico).
Temario 3EV: interfaces, colecciones, ficheros. Un `Main`/`Done` por carpeta. Ver `../FUENTES.md`.

---

## E01_FiguraDescriptible (2,5)

1. Interfaz `Descriptible` con `String describir()`.
2. Clases `Circulo` (radio) y `Rectangulo` (base, altura) que la implementan.
3. En `main`: crea uno de cada, muestra `describir()` (área incluida en el texto).

## E02_InventarioLista (2,5)

1. `ArrayList<String>` de productos.
2. Lee líneas hasta `FIN` (no se añade).
3. Muestra tamaño y lista en orden de inserción.
4. Si vacío: `Inventario vacio`.

## E03_NotasFichero (2,5)

1. Lee nombre de fichero (ruta relativa).
2. Cada línea: `nombre;nota` (`nota` double).
3. Muestra media con 2 decimales (`Locale.US`) o `Sin notas` si vacío/error de lectura tratado con mensaje `Error de lectura`.

## E04_AgendaMap (2,5)

1. `HashMap<String,String>` telefono por nombre.
2. Menú: `1` alta, `2` consulta, `0` salir.
3. Alta: nombre y telefono. Consulta: muestra telefono o `No encontrado`.
