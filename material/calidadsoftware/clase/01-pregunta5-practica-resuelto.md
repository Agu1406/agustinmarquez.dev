# Práctica. Pregunta 5. Resuelto

Solo para corregir. No se lo des a David antes de que entregue.

## A. Ishikawa

El diagrama de causa-efecto ordena las posibles causas de un problema. El efecto va a la derecha. Las espinas agrupan causas. Sirve para no saltar a una solución antes de ver de dónde puede venir el fallo.

Pasos: efecto claro, espina, 3 a 6 causas mayores, causas de primer nivel, causas de segundo nivel si aportan, causas raíz y acción.

**Supuestos:** dos mecánicos, cambio de cámara y cubierta, compresor propio, parches de un solo proveedor, local pequeño con suelo irregular.

Efecto: **La rueda vuelve a pinchar a los pocos días**.

![Diagrama de Ishikawa del pinchazo](diagramas/ishikawa-pinchazo.svg)

Mano de obra:

- El mecánico nuevo no lija bien la zona del parche.
- No se comprueba si el pinchazo viene de dentro o de un radio suelto.
- Se entrega la bici sin inflar a la presión que marca la cubierta.

Maquinaria:

- El manómetro del compresor marca de más.
- Las desmontadoras tienen el borde mellado y pellizcan la cámara nueva.
- No hay útil para ver si la llanta está ovalada.

Método:

- No se busca el objeto clavado dentro de la cubierta antes de cerrar.
- El parche se da por seco sin respetar el tiempo del pegamento.
- No hay prueba de inflado y espera de diez minutos antes de entregar.

Material:

- Cámaras de grosor fino para bicis de ciudad con carga.
- Pegamento abierto desde hace meses.
- Cubiertas ya gastadas que el cliente pide reutilizar.

Medio ambiente:

- El suelo del taller tiene virutas y el cliente sale por un tramo de obra.
- En días de lluvia la cubierta entra con humedad y el parche no agarra.

Causas raíz razonables:

1. No se inspecciona el interior de la cubierta. Acción: buscar el cristal o la grapa antes de montar la cámara.
2. El parche se cierra antes de tiempo y con pegamento viejo. Acción: pegamento nuevo y tiempo de secado en la orden de trabajo.
3. La presión de salida es falsa. Acción: calibrar el manómetro cada semana y anotar la presión de entrega.

Si David puso preguntas en vez de causas, se lo señalas. Si dibujó las 5M y no cerró con causas raíz, le falta la mitad de la nota.

## B. Pareto

Pareto ordena causas por frecuencia y muestra cuáles concentran el problema. El objetivo es priorizar, no listar.

Total: 80 + 50 + 30 + 20 + 12 + 8 = **200**.

| Causa | Incidencias | % | % acumulado |
|-------|-------------|---|-------------|
| Entrega fuera de plazo | 80 | 40,0 | 40,0 |
| Paquete dañado | 50 | 25,0 | 65,0 |
| Dirección mal leída | 30 | 15,0 | 80,0 |
| Cliente ausente | 20 | 10,0 | 90,0 |
| Etiqueta ilegible | 12 | 6,0 | 96,0 |
| Otras | 8 | 4,0 | 100,0 |

Gráfico: barras 80, 50, 30, 20, 12, 8. Línea acumulada 40, 65, 80, 90, 96, 100. Raya en el 80.

![Diagrama de Pareto de la mensajería](diagramas/pareto-mensajeria.svg)

Las tres primeras causas suman el 80 por ciento: plazo, daño y dirección mal leída.

Acción 1: revisar las rutas que llegan tarde y medir el porcentaje de entregas en plazo cada día.  
Acción 2: reforzar el embalaje de los envíos frágiles y obligar a confirmar la dirección con el cliente antes de salir a ruta.

La etiqueta y el cliente ausente se tratan después. No hace falta que el corte caiga en un número redondo de causas. Aquí cae justo en el 80.
