# E02. Resuelto

Modelo para corregir.

## Pregunta 1

Plan: el problema es el retraso. Meta: bajar los retrasos de hora punta, que son la mitad. Acción prevista: un autobús de refuerzo en las dos líneas con más retraso, y revisión de averías la noche anterior. Pertenece a Plan porque aún no se ha cambiado el servicio.

Do: durante tres semanas se pone el refuerzo solo en esas dos líneas y se anotan los retrasos. Es Do porque es la prueba, no la norma de toda la red.

Check: se compara el porcentaje de viajes con retraso, en esas líneas, antes y después. Si el retraso de hora punta baja y el de avería no, el refuerzo ayuda y la avería sigue. Check es medir contra la meta.

Act: si el dato mejora, el refuerzo pasa a norma en esas líneas. Si no mejora, se prueba otra acción. La avería se trata en otro ciclo, porque no era la causa que se atacó.

Antes de estandarizar: dos semanas más con el mismo refuerzo, midiendo el porcentaje de viajes puntuales. Si se mantiene la mejora, se deja fijo.

## Pregunta 2

Supuestos: el alumno entra con su usuario, ve vídeos y sube ficheros, y se evalúa la plataforma, no la calidad del temario.

- Reconocer adecuación: el alumno ve, sin preguntar, que ahí se entrega el trabajo. Métrica: porcentaje de alumnos nuevos que encuentran la entrega en el primer intento.
- Aprendibilidad: minutos hasta entregar el primer trabajo sin ayuda. Objetivo: menos de 10.
- Operabilidad: la entrega se puede hacer con teclado y con el lector de pantalla del centro. Métrica: tareas de entrega completadas solo con teclado.
- Protección frente a errores: si el fichero no es PDF, la plataforma lo dice antes de enviar. Métrica: envíos rechazados después de pulsar entregar, que podrían haberse avisado antes.
- Estética: la nota y la fecha límite se distinguen del resto. Métrica: alumnos que, en una prueba, señalan bien la fecha límite.
- Accesibilidad: contraste y texto alternativo en los controles de entrega. Métrica: controles sin nombre accesible. Objetivo: 0.

## Pregunta 3

Entradas posibles: plan de gestión de la calidad, métricas, entregables de la plataforma, datos de las pruebas, solicitudes de cambio aprobadas.

Herramientas posibles: pruebas, inspección, muestreo, listas de control, histograma de defectos, diagrama de control, análisis de causa raíz.

Aplicación:

- Entregable: la versión que permite subir un PDF.
- Métrica: el trabajo subido queda guardado y visible para el tutor.
- Prueba: 40 entregas correctas y 10 con fichero vacío o de otro tipo.
- Resultado: 38 de 40 correctas quedan visibles. Las 10 incorrectas se rechazan. Dos correctas se pierden si el alumno cierra el navegador.
- El entregable no se verifica. Sale una solicitud de cambio para no perder la subida al cerrar.
- Lista de control: fichero guardado, aviso al alumno, aviso al tutor, reintento.

## Pregunta 4

Define: la corrección tarda 12 días y el compromiso es 5. Objetivo: media de 5 días en seis semanas. Equipo: dos tutores y secretaría. Fuera: el contenido del temario.

Measure: durante dos semanas se anota, en cada trabajo, fecha de entrega y fecha de corrección. Línea base: media 12 días.

Analyze: de esos 12 días, 7 son trabajos que nadie ve porque llegan a correos distintos, y 5 son la corrección en sí. La causa principal es que no hay una bandeja común.

Improve: piloto de dos semanas con una sola bandeja y un tutor de guardia. Si la media baja, se extiende. Contratar otro tutor sin juntar las entregas no se elige primero.

Control: secretaría publica cada lunes la media de días de corrección. Si una semana pasa de 5, se mira qué trabajos siguen en la bandeja. Responsable: el coordinador de tutores.

## Pregunta 5

Pareto ordena causas por frecuencia para priorizar. El objetivo es ver cuáles concentran el problema.

Total: 64 + 40 + 24 + 16 + 10 + 6 = **160**.

| Causa | Quejas | % | % acumulado |
|-------|--------|---|-------------|
| Corrección fuera de plazo | 64 | 40,0 | 40,0 |
| Vídeo que no carga | 40 | 25,0 | 65,0 |
| Duda sin respuesta en el foro | 24 | 15,0 | 80,0 |
| Nota mal publicada | 16 | 10,0 | 90,0 |
| Enlace de clase caducado | 10 | 6,25 | 96,25 |
| Otras | 6 | 3,75 | 100,0 |

Gráfico: barras 64, 40, 24, 16, 10, 6. Línea 40, 65, 80, 90, 96, 100.

![Diagrama de Pareto de la academia](../diagramas/pareto-academia.svg)

Las tres primeras suman el 80 por ciento: plazo de corrección, vídeo y foro.

Acción 1: bandeja única de entregas y recuento semanal de correcciones fuera de plazo.  
Acción 2: comprobar cada lunes que los vídeos de la semana cargan, y asignar un tutor de foro con plazo de respuesta de 48 horas.

La nota mal publicada se mira después, aunque también importa. No es de las que más quejas acumulan.
