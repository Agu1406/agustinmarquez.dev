# E02 — Examen práctico 3.ª evaluación (Modelo B)

**Fuente:** Apuntes DAM (permiso) · https://apuntesdam.com/subject/programacion/examen-practico  
**Módulo:** 0485 Programación · Java  
**Duración:** 2 horas · **Total:** 10 puntos

## Instrucciones

1. Hay **4 ejercicios**. La puntuación va junto a cada título.
2. Compila y ejecuta cada uno por separado. Lee con `Scanner` (nómbralo `teclado`; no lo cierres) **en el orden indicado** y muestra la salida **exactamente** como en los ejemplos (`Locale.US` donde haya decimales). Evita contadores `i`/`j`/`k`; usa nombres descriptivos.
3. Alcance 3.ª evaluación: POO/`Comparable`, ficheros binarios, colas/mapas, JDBC con transacciones (H2).
4. Un programa que no compila no puntúa.
5. **E04:** JAR de **H2** en el classpath en runtime.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Clasificación de liga | 2,5 |
| 2. Estación meteorológica (binario) | 2,5 |
| 3. Cola de impresión | 2,5 |
| 4. Transferencias JDBC (H2) | 2,5 |
| **Total** | **10** |

---

## E01_ClasificacionLiga (2,5 puntos)

Clase `Equipo` con nombre, ganados, empatados, perdidos, goles a favor y en contra.  
`puntos()` = 3×G + E; `jugados()` = G+E+P; `diferencia()` = favor − contra.  
`Comparable`: más puntos, luego más diferencia, luego nombre ascendente.

### Qué debe hacer el programa

1. Lee `n`. Si `n == 0`: `Sin equipos` y termina.
2. Lee `n` líneas lógicas: nombre + 5 enteros (G E P favor contra).
3. Ordena y muestra:  
   `K. Nombre P pts (J PJ, +D)` o `(J PJ, -D)` / `(J PJ, 0)` según la diferencia.

### Ejemplo

```text
2
Alpha 2 1 0 5 2
Beta 2 0 1 4 3
```

```text
1. Alpha 7 pts (3 PJ, +3)
2. Beta 6 pts (3 PJ, +1)
```

---

## E02_EstacionMeteorologica (2,5 puntos)

Lee `n` pares hora (`int` 0–23) y temperatura (`double`). Valida con `MedidaException`.  
Escribe válidas en `medidas.dat` (binario: `int` + `double` por medida). Luego lee el fichero y resume.

### Qué debe hacer el programa

1. Si hora fuera de 0…23: `Descartada: Hora fuera de rango: H`.
2. Si temperatura &lt; −50 o &gt; 60: `Descartada: Temperatura imposible: T`.
3. Si no queda ninguna válida: `Sin medidas`.
4. Si hay:  
   `Medidas: N`  
   `Máxima: X.X grados a las H h`  
   `Mínima: Y.Y grados a las H h`  
   `Media: Z.Z grados` (`Locale.US`, un decimal).

### Ejemplo

```text
3
10 22.5
25 15.0
12 18.0
```

```text
Descartada: Hora fuera de rango: 25
Medidas: 2
Máxima: 22.5 grados a las 10 h
Mínima: 18.0 grados a las 12 h
Media: 20.3 grados
```

---

## E03_ColaImpresion (2,5 puntos)

Cola FIFO de trabajos (`usuario`, `paginas`). Comandos hasta `FIN`:

- `ENVIAR usuario paginas`
- `IMPRIMIR` — saca el primero; si vacía: `Cola vacía`; si no: `Imprimiendo: usuario (P págs.)`
- `CANCELAR usuario` — quita todos los pendientes de ese usuario; `Cancelados: K de usuario`

Al final: `Pendientes: N` y `Páginas impresas:` por usuario (orden de nombre) o `Páginas impresas: ninguna`.

### Ejemplo

```text
ENVIAR Ana 10
ENVIAR Luis 5
ENVIAR Ana 3
IMPRIMIR
CANCELAR Ana
FIN
```

```text
Imprimiendo: Ana (10 págs.)
Cancelados: 1 de Ana
Pendientes: 1
Páginas impresas:
- Ana: 10
```

---

## E04_TransferenciasBanco (2,5 puntos)

H2 `jdbc:h2:mem:banco;MODE=MySQL`. Tablas `cuenta(id, titular, saldo)` y `movimiento`.  
Transacciones: `setAutoCommit(false)`; commit si OK, rollback si falla.

### Qué debe hacer el programa

1. Lee `n` y `n` triples: id, titular, saldo (`Locale.US`).
2. Hasta `FIN`, líneas `origen destino importe`:
   - Si no hay saldo en origen: `Rechazada: X.XX € de O a D (no hay saldo)` + rollback.
   - Si destino no existe: `Rechazada: X.XX € de O a D (no existe la cuenta D)` + rollback.
   - Si OK: inserta movimiento, commit, `Hecha: X.XX € de O a D`.
3. Lista cuentas `id titular: S.SS €` ordenadas por id.
4. `Movimientos: N`.

### Ejemplo

```text
2
1 Ana 100.00
2 Luis 50.00
1 2 30.00
2 1 200.00
FIN
```

```text
Hecha: 30.00 € de 1 a 2
Rechazada: 200.00 € de 2 a 1 (no hay saldo)
1 Ana: 70.00 €
2 Luis: 80.00 €
Movimientos: 1
```
