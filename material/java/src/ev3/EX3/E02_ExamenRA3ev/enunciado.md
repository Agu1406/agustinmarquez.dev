# E02 — Examen 3.ª evaluación (Modelo B) — estilo Apuntes DAM

Adaptado con permiso de apuntesdam.com. Temario 3EV: excepciones propias, colecciones, ficheros, idea JDBC.
Ver `../FUENTES.md`.

---

## E01_SaldoException (2,5)

Excepción `SaldoInsuficienteException`. Clase `Cuenta` con `retirar`. Si saldo < importe, lanza. Demo en main.

## E02_ColaPedidos (2,5)

`LinkedList<String>` como cola: lee pedidos hasta `FIN`, luego atiende (poll) uno a uno mostrando cada uno.

## E03_ExportarCsv (2,5)

Lee `n`, luego `n` líneas `nombre;edad`, escribe `salida.csv` con esas líneas. Mensaje `Exportado` o `Error de escritura`.

## E04_ConsultaJdbcIdea (2,5)

Sin BD real: muestra por consola los pasos tipicos (URL, connection, statement, ResultSet, close en orden inverso / try-with-resources) como texto fijo educativo de 5 lineas numeradas.
