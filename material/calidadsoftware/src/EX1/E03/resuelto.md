# E03. Resuelto

Modelo para corregir.

## Pregunta 1

- No conformidad: no se cumple un requisito. El certificado lleva un número de serie que no es el de la báscula calibrada.
- Corrección: se actúa sobre ese certificado. Se anula, se emite el correcto y se avisa al cliente.
- Acción correctiva: se quita la causa para que no se repita. Si la causa es copiar el número a mano, se pasa a leer el código de la báscula.
- Acción preventiva: se actúa antes del fallo. Si va a entrar un técnico nuevo, se le forma en el registro del número de serie antes de que firme certificados.

Procedimiento:

1. Puede abrirla el cliente, una auditoría o el propio técnico.
2. Se registra fecha, báscula, requisito roto y evidencia.
3. Se corrige el certificado ya emitido.
4. Se busca la causa.
5. Se asigna acción correctiva, responsable y fecha.
6. Se comprueba, en los certificados siguientes, que el número de serie coincide.
7. Si solo hay un riesgo, sin fallo aún, se abre acción preventiva.
8. Se cierra cuando la comprobación está hecha y registrada.

## Pregunta 2

Supuestos: el programa corre en el puesto de báscula, guarda la pesada y el pago, y a veces se corta la luz. Se evalúa el software, no la báscula física.

- Madurez: el programa no falla en uso normal. Métrica: pesadas perdidas por cada cien, en una semana.
- Disponibilidad: está usable cuando llega el socio. Métrica: porcentaje de horas de patio en que se puede pesar. Objetivo: 99.
- Tolerancia a fallos: si se corta la red, la pesada ya hecha no desaparece. Métrica: pesadas recuperadas tras un corte, sobre pesadas en curso.
- Capacidad de recuperación: tras el corte, el puesto vuelve a operar. Métrica: minutos hasta poder registrar otra pesada. Ejemplo: tras un corte, el programa reabre la última pesada no cerrada.

## Pregunta 3

Entradas: acta del proyecto, requisitos, riesgos (el corte de luz), interesados, lecciones de la versión vieja.

Herramientas: entrevistas a los pesadores, coste de la calidad, diagrama del flujo de pesada, planificación de pruebas de corte de luz, reuniones.

Salidas: plan de gestión de la calidad, métricas y actualizaciones.

Aplicación: la versión vieja ya demuestra el fallo. El plan nuevo exige que una pesada confirmada quede guardada aunque se corte la luz. Métrica: pesadas recuperadas tras un corte de prueba. La prueba se planifica antes de programar, no al final. Coste de la calidad: repetir el pago mal hecho cuesta más que guardar la pesada en local. Salida: métrica «cero pesadas confirmadas perdidas en la prueba de corte», con responsable de la prueba.

## Pregunta 4

- Define: problema, objetivo y equipo.
- Measure: qué se mide y valor de partida.
- Analyze: causa comprobada.
- Improve: solución probada.
- Control: la mejora se mantiene.

1. Define. El acta y el problema abren el proyecto.
2. Measure. La línea base es una medida, todavía no una causa.
3. Analyze. La causa verificada sale de analizar los datos.
4. Improve. El piloto prueba la solución.
5. Control. El procedimiento nuevo y la revisión mensual sostienen la mejora. El procedimiento nuevo también puede citarse como salida de Improve, si se justifica que es el estándar que deja la mejora. En este modelo lo pongo en Control porque el enunciado añade la revisión mensual.

Caso:

Define: el 6 por ciento de tickets no cuadra con el albarán. Meta: 1 por ciento en tres meses. Equipo: pesador, administrativo y responsable de báscula.

Measure: durante dos semanas se comparan 200 tickets con su albarán. Línea base: 6 de cada 100 no cuadran.

Analyze: en los descuadres, la mayoría tiene el peso tecleado a mano después de imprimir. La causa verificada es la transcripción, no la báscula.

Improve: piloto de una semana en la que el ticket toma el peso de la báscula y no se puede reescribir. Se vuelve a medir el porcentaje.

Control: cada viernes se mira el porcentaje de descuadres. Responsable: el administrativo. Si una semana pasa del 1 por ciento, se revisan los tickets de esa semana. El bloqueo de reescritura queda en el procedimiento del puesto.

## Pregunta 5

Ishikawa busca causas de un efecto concreto. El efecto va a la derecha.

Pasos: efecto, espina, causas mayores, causas menores, causas raíz y acción.

Supuestos: dos pesadores, tarjeta de socio y ticket impreso al cerrar la pesada.

Efecto: **Ticket con el socio equivocado**.

![Diagrama de Ishikawa del ticket](../diagramas/ishikawa-socio.svg)

- Mano de obra: el pesador nuevo elige el socio de la lista sin mirar la matrícula.
- Maquinaria: el lector de tarjeta falla y se busca el socio a mano, por un nombre parecido.
- Método: si el socio no lleva tarjeta, no hay segunda comprobación con el DNI.
- Material: hay tarjetas viejas de socios que ya no están de alta y siguen leyéndose.
- Medio: en hora punta hay dos remolques a la vez y las tarjetas se cambian de mano.

Causas raíz: búsqueda por nombre parecido, falta de segunda comprobación y tarjetas de baja que siguen activas. Acciones: si falla el lector, confirmar matrícula y DNI, bloquear tarjetas de baja, y no cerrar el ticket sin mostrar el nombre en pantalla grande.
