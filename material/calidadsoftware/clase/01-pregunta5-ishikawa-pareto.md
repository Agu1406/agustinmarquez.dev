# Pregunta 5. Ishikawa y Pareto

Leéis la pregunta. La resolvéis escribiendo. Si hay números de quejas, es Pareto. Si hay un defecto y no hay recuento, es Ishikawa.

## A. Ishikawa

**Pregunta.** Una planta de envasado de zumo detecta que un lote de cada diez sale con el tapón mal cerrado. El tapón no sella y el producto se derrama en el transporte.

1. Explica qué es un diagrama de Ishikawa y para qué sirve.
2. Enumera los pasos para construirlo.
3. Dibuja el diagrama aplicado a este caso, con causas concretas.
4. Indica tres causas raíz y una acción para cada una.

**Resolución.**

El diagrama de causa-efecto ordena las posibles causas de un problema. El efecto va a la derecha. Sirve para no corregir a ciegas.

Pasos: efecto claro, espina, de 3 a 6 causas mayores, causas de primer nivel, causas de segundo nivel si aportan, causas raíz y acción. En este examen las causas mayores son las 5M: mano de obra, maquinaria, método, material y medio ambiente. Una causa no es una pregunta. Se escribe el hecho: «el cabezal tiene holgura», no «¿está descalibrado?».

Supuestos: la línea lleva extrusora, llenadora y taponadora. Hay dos turnos. El de noche tiene más personal nuevo. El tapón lo sirve un proveedor externo. No hay recuento de causas, así que no se usa Pareto.

Efecto: **Tapón mal cerrado en el envasado de zumo**.

![Diagrama de Ishikawa del tapón mal cerrado](diagramas/ishikawa-tapon.svg)

Mano de obra:

- El operario de noche no comprueba el par de apriete.
- Formación de una hora, sin práctica en la taponadora.
- En el cambio de turno nadie deja nota de la última avería.

Maquinaria:

- El cabezal de la taponadora tiene holgura. El tornillo de fijación no se revisa en el parte diario.
- El sensor de tapón presente falla y deja pasar botellas sin tapón.
- El mantenimiento es correctivo: se repara cuando ya hay derrames.

Método:

- No hay pauta escrita de par de apriete por formato de botella.
- El control de sellado se hace al final del lote, no en línea.
- Se cambia de formato sin volver a ajustar la taponadora.

Material:

- Llegan tapones de dos proveedores con distinta altura. Compras cambió de proveedor sin avisar a producción.
- El liner del tapón viene deformado en algunos palets.
- La botella, al salir caliente de la llenadora, encoge y el tapón no asienta.

Medio ambiente:

- En verano la nave supera los 32 grados y el plástico del tapón se ablanda.
- Hay humedad junto a la taponadora y los tapones se pegan en el alimentador.

Causas raíz y acciones:

1. La taponadora no tiene el par de apriete controlado ni un control en línea. Acción: fijar el par por formato y medirlo cada hora.
2. Entran tapones de distinta altura. Acción: homologar un solo tapón, con inspección de entrada.
3. El turno de noche no tiene la pauta ni la formación. Acción: formar a ese turno con la pauta delante de la máquina.

## B. Pareto

**Pregunta.** Una biblioteca universitaria recogió 250 quejas en un mes:

| Causa | Quejas |
|-------|--------|
| Espera larga en el préstamo | 90 |
| Libros mal colocados | 70 |
| Ruido en la sala | 40 |
| Web de reservas caída | 25 |
| Horario corto | 15 |
| Otras | 10 |

1. Explica qué es un diagrama de Pareto y cuál es su objetivo.
2. Construye la tabla ordenada, con frecuencia, porcentaje y porcentaje acumulado.
3. Dibuja el gráfico: barras y línea de acumulado.
4. Di qué causas se acercan al 80 por ciento.
5. Propón dos acciones prioritarias.

**Resolución.**

Pareto ordena las causas por frecuencia. Pocas causas suelen explicar la mayor parte del problema. El objetivo es priorizar. Se mira dónde el acumulado se acerca al 80 por ciento. No hace falta que sea exactamente el 20 por ciento de las causas.

Total: 90 + 70 + 40 + 25 + 15 + 10 = **250**.

| Causa | Quejas | % | % acumulado |
|-------|--------|---|-------------|
| Espera larga en el préstamo | 90 | 36,0 | 36,0 |
| Libros mal colocados | 70 | 28,0 | 64,0 |
| Ruido en la sala | 40 | 16,0 | 80,0 |
| Web de reservas caída | 25 | 10,0 | 90,0 |
| Horario corto | 15 | 6,0 | 96,0 |
| Otras | 10 | 4,0 | 100,0 |

Cuentas: 90 / 250 = 36 %. 70 / 250 = 28 %, acumulado 64. 40 / 250 = 16 %, acumulado 80.

![Diagrama de Pareto de las quejas de la biblioteca](diagramas/pareto-biblioteca.svg)

Gráfico: eje horizontal con las causas ya ordenadas. Barras de 90, 70, 40, 25, 15 y 10. Línea de acumulado por 36, 64, 80, 90, 96 y 100. Raya en el 80.

Las tres primeras causas suman el 80 por ciento: espera en el préstamo, libros mal colocados y ruido. Explican 200 de 250 quejas.

Acción 1: abrir un segundo puesto de préstamo en hora punta y medir la espera.  
Acción 2: recuento diario de estanterías y un aviso de silencio en sala, con una persona que lo haga cumplir en las horas de más afluencia.

La web, el horario y el resto se miran después.
