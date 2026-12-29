# E01. Resuelto

Modelo para corregir. No es la única redacción válida. Sí tiene que aparecer el método y el caso.

## Pregunta 1

1. Enfoque al cliente: se mide el tiempo que el edificio está sin ascensor, porque eso es lo que nota el vecino.
2. Liderazgo: dirección fija la meta de averías repetidas y la revisa cada mes.
3. Compromiso de las personas: el técnico puede dejar el ascensor parado si ve un riesgo, sin que se le penalice.
4. Enfoque a procesos: el aviso, la visita, la pieza y el cierre se tratan como un solo proceso.
5. Mejora: cada mes se coge la avería que más se repite y se cambia el procedimiento.
6. Decisiones basadas en evidencia: no se amplía la plantilla por impresión. Se mira el número de avisos fuera de plazo.
7. Gestión de las relaciones: el proveedor de piezas recibe el recuento de piezas que fallan al montarlas.

## Pregunta 2

Supuestos: la aplicación guarda datos clínicos, el paciente entra con usuario propio, el médico ve solo a sus pacientes, y la evaluación es del software, no del centro físico.

- Confidencialidad: un paciente no ve resultados ajenos. Métrica: accesos a historias sin permiso. Objetivo: 0.
- Integridad: un resultado no cambia después de publicado. Métrica: resultados modificados sin rastro de auditoría. Objetivo: 0.
- No repudio: quien renueva una receta no puede negarlo. Métrica: porcentaje de renovaciones con usuario y hora. Objetivo: 100.
- Responsabilidad: cada cambio de cita queda ligado a una cuenta. Métrica: cambios sin usuario. Objetivo: 0.
- Autenticidad: entra quien dice ser. Métrica: intentos con credencial ajena bloqueados. Ejemplo: una contraseña filtrada no basta si hay segundo factor.

## Pregunta 3

1. Auditoría de calidad: revisar si cada entrega de la app pasó la lista de pruebas de acceso a resultados, no programar la pantalla.
2. Análisis de procesos: ver en qué paso del alta un paciente queda asignado al médico incorrecto.
3. Resolución de problemas: un resultado de prueba se ve desde otra cuenta. Se busca la causa, se corrige y se repite la prueba.
4. Lista de comprobación: usuario, rol, cierre de sesión, registro de acceso, antes de dar la entrega por buena.
5. Ishikawa de «un paciente ve un resultado ajeno», para separar fallo de permiso, de sesión y de dato mal cargado.

## Pregunta 4

Define: el análisis urgente tarda 4 días y el compromiso es 1. Objetivo: bajar la media a 1 día en ocho semanas. Equipo: un técnico, el validador y recepción de muestras. Fuera de alcance: análisis no urgentes.

Measure: durante diez días se registra, en cada urgente, hora de entrada, hora de resultado y hora de validación. Línea base: media 4 días. También el porcentaje que pasa de 1 día.

Analyze: de esos 4 días, 2 son espera hasta que el validador mira el resultado, 1 es la muestra sin hora de entrada y 1 es el análisis. La causa principal es la validación con una sola persona, no la técnica del análisis.

Improve: se prueba, una semana, una segunda firma en turno de tarde y el registro de hora de entrada. Si la media baja, se extiende. Añadir técnicos sin tocar la validación no se elige, porque no ataca la causa principal.

Control: recepción publica cada día la media de urgentes. Responsable: el jefe de laboratorio. Si dos días la media supera 1 día, se revisa la cola de validación de ese día. Una vez al mes se mira la queja del centro de salud.

## Pregunta 5

Ishikawa ordena causas de un problema. El efecto va a la derecha. Sirve para no corregir a ciegas.

Pasos: efecto claro, espina, causas mayores, causas de primer y segundo nivel, causas raíz y acción.

Supuestos: dos auxiliares etiquetan, la impresora es compartida y el frasco se etiqueta después de llenarlo.

Efecto: **Frasco con la etiqueta de otro paciente**.

![Diagrama de Ishikawa de la etiqueta](../diagramas/ishikawa-etiqueta.svg)

- Mano de obra: el auxiliar nuevo etiqueta un lote entero antes de pegar. Nadie coteja nombre y frasco.
- Maquinaria: la impresora atasca y saca dos etiquetas seguidas del paciente anterior.
- Método: no hay lectura del código del volante antes de pegar. Se etiqueta lejos del puesto de llenado.
- Material: etiquetas del rollo anterior se quedan pegadas en la mesa.
- Medio: el mostrador es estrecho y se mezclan frascos de dos pacientes.

Causas raíz: etiquetar por lotes, no cotejar el volante, e impresora que repite la etiqueta anterior. Acciones: un frasco cada vez, cotejo obligatorio del código, y limpieza de la impresora al cambiar de paciente.
