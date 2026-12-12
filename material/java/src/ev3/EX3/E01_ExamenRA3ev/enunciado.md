# E01 — Examen práctico 3.ª evaluación (Modelo A)

**Fuente:** Apuntes DAM (permiso) · https://apuntesdam.com/subject/programacion/examen-practico  
**Módulo:** 0485 Programación · Java  
**Duración:** 2 horas · **Total:** 10 puntos

## Instrucciones

1. Hay **4 ejercicios**. La puntuación va junto a cada título.
2. Compila y ejecuta cada uno por separado. Lee con `Scanner` (nómbralo `teclado`; no lo cierres) **en el orden indicado** y muestra la salida **exactamente** como en los ejemplos (`Locale.US` donde haya decimales). Evita contadores `i`/`j`/`k`; usa nombres descriptivos.
3. Alcance 3.ª evaluación: interfaces/POO, ficheros, colecciones, JDBC (H2 en memoria).
4. Un programa que no compila no puntúa. Entrega aunque no hayas terminado.
5. **E04:** hace falta el JAR de **H2** en el classpath en runtime.

| Ejercicio | Puntos |
|-----------|--------|
| 1. Tarifas de aparcamiento (`Cobrable`) | 2,5 |
| 2. Lecturas de contador (fichero) | 2,5 |
| 3. Inscripciones campus (colecciones) | 2,5 |
| 4. Almacén JDBC (H2) | 2,5 |
| **Total** | **10** |

---

## E01_TarifasAparcamiento (2,5 puntos)

Interfaz `Cobrable` con `tipo()`, `minutos()`, `importe()` y `ticket()` por defecto:
`Tipo, N min: X.XX €` (`Locale.US`).

Clases: `Coche` (0,04 €/min, tope 18 €), `Moto` (0,02 €/min), `Furgoneta` (2 € + 0,06 €/min).

### Qué debe hacer el programa

1. Lee un entero `n` (número de vehículos).
2. Lee `n` pares: tipo (`coche` / `moto` / `furgoneta`) y minutos (`int`).
3. Si el tipo no es uno de esos: `Tipo desconocido: …` (no lo añades a la lista).
4. Si la lista queda vacía: `Sin vehículos` y termina.
5. Si no: imprime el `ticket()` de cada uno, luego `Total: X.XX €` y `Más caro: ` + ticket del de mayor importe.

### Ejemplo

```text
3
coche 100
moto 50
furgoneta 10
```

```text
Coche, 100 min: 4.00 €
Moto, 50 min: 1.00 €
Furgoneta, 10 min: 2.60 €
Total: 7.60 €
Más caro: Coche, 100 min: 4.00 €
```

---

## E02_LecturasContador (2,5 puntos)

Líneas `fecha;lectura` hasta `FIN`. Validar formato y que la lectura no baje respecto a la anterior (`LecturaException`). Guardar válidas en `lecturas.txt`, luego calcular consumos entre lecturas consecutivas.

### Qué debe hacer el programa

1. Lee líneas hasta `FIN`.
2. Si no hay exactamente 2 campos separados por `;`, o la lectura no es entera: `Línea no válida: …`.
3. Si la lectura es menor que la anterior válida: `Error: La lectura baja de X a Y`.
4. Escribe las válidas en `lecturas.txt`.
5. Si hay menos de 2 válidas: `Faltan lecturas`.
6. Si no: por cada salto, `fecha: C kWh` y al final `Consumo total: T kWh`.

### Ejemplo

```text
2024-01-01;100
2024-02-01;150
2024-03-01;140
2024-04-01;200
FIN
```

```text
Error: La lectura baja de 150 a 140
2024-02-01: 50 kWh
2024-04-01: 50 kWh
Consumo total: 100 kWh
```

(Nota: la línea inválida por bajada no se guarda; el consumo se calcula solo entre válidas consecutivas en el fichero.)

---

## E03_InscripcionesCampus (2,5 puntos)

Comandos `ALTA nombre actividad` / `BAJA nombre actividad` hasta `FIN`. `TreeMap` de actividad → lista de nombres.

### Qué debe hacer el programa

1. `ALTA`: si ya está en esa actividad → `Repetido: nombre en actividad`; si no, añade.
2. `BAJA`: si no estaba → `No inscrito: nombre en actividad`; si la lista queda vacía, elimina la actividad.
3. Tras `FIN`, si no hay actividades: `Sin inscripciones`.
4. Si hay: por cada actividad (orden natural de clave)  
   `actividad (N): nombre1, nombre2, …`
5. `Participantes: ` (personas distintas).
6. `Más actividades: nombre (K)` (quien está en más actividades; empate: la primera en orden del conteo).

### Ejemplo

```text
ALTA Ana Yoga
ALTA Ana Natacion
ALTA Luis Yoga
BAJA Ana Yoga
FIN
```

```text
Natacion (1): Ana
Yoga (1): Luis
Participantes: 2
Más actividades: Ana (1)
```

---

## E04_AlmacenJdbc (2,5 puntos)

H2 en memoria `jdbc:h2:mem:almacen;MODE=MySQL`, usuario `sa`, clave vacía. Tabla  
`producto (id AUTO, nombre, stock, precio)`.

### Qué debe hacer el programa

1. Lee `n` y luego `n` triples: nombre (`String`), stock (`int`), precio (`double`, `Locale.US`).
2. Comandos hasta `FIN`:
   - `VENTA id unidades` — si no existe: `No existe el producto id`; si stock insuficiente: `Sin stock de nombre: quedan S`; si OK: `Vendidas U de nombre` y resta stock.
   - `REPONER id unidades` — si no existe: `No existe el producto id`; si OK: `Repuesto el producto id: +U`.
3. Tras `FIN`: listado `Stock bajo:` de productos con stock &lt; 5 (`ORDER BY stock, nombre`), o `Stock bajo: ninguno`.
4. `Valor del almacén: X.XX €` = suma de `stock * precio`.

### Ejemplo

```text
2
Tornillo 10 0.50
Tuerca 3 0.20
VENTA 1 2
REPONER 2 1
FIN
```

```text
Vendidas 2 de Tornillo
Repuesto el producto 2: +1
Stock bajo: ninguno
Valor del almacén: 4.80 €
```

(Con stock de Tuerca 3 y Tornillo 8 tras la venta: valor = 8×0.50 + 4×0.20 = 4.80.)
