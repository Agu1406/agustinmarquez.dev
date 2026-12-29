# Pregunta 2. ISO/IEC 25010

Leéis la pregunta. La resolvéis escribiendo. Primero los supuestos. Luego la característica que pide el examen, sus subcaracterísticas, una métrica y un ejemplo del caso.

ISO 25010 habla del producto software, no de la empresa. ISO 9001 es otra pregunta.

Calidad de producto: adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad, portabilidad.

Calidad de uso, solo si el enunciado la pide: eficacia, eficiencia, satisfacción, ausencia de riesgo, cobertura de contexto.

**Pregunta.** Una residencia de estudiantes usa una app para abrir la puerta con el móvil y avisar de averías. Dirección pide evaluar la característica **Seguridad**.

1. Escribe los supuestos sobre el producto.
2. Nombra y describe las subcaracterísticas de Seguridad.
3. Define una métrica para cada subcaracterística y un ejemplo aplicado a esta app.

**Resolución.**

Supuestos:

- La app habla con la cerradura por internet.
- Hay datos personales: nombre, habitación y registro de aperturas.
- Los alumnos usan su propio móvil.
- No se evalúa la solidez de la puerta física, solo el producto software.

1. **Confidencialidad.** Solo ve el registro quien debe. Métrica: consultas al registro hechas sin permiso. Objetivo: 0. Ejemplo: un alumno intenta ver las aperturas de otra habitación y la app lo niega.
2. **Integridad.** El registro no se altera. Métrica: aperturas del log que no coinciden con el evento de la cerradura, en una semana. Objetivo: 0.
3. **No repudio.** Quien abre no puede negar que abrió. Métrica: porcentaje de aperturas con usuario, hora y dispositivo. Objetivo: 100.
4. **Responsabilidad.** Cada acción queda ligada a una cuenta. Métrica: acciones sin usuario identificado. Objetivo: 0.
5. **Autenticidad.** Entra quien dice ser. Métrica: intentos con credencial ajena bloqueados. Ejemplo: una contraseña robada no basta si la residencia exige un segundo factor.

Si una métrica falla, la característica seguridad no está cumplida aunque la puerta abra.

Si el examen pregunta qué más se miraría: fiabilidad, porque si la app cae el alumno no entra, y usabilidad, porque un aviso confuso acaba en una puerta abierta a destiempo.

Si después quieres que lo haga solo: un centro de formación usa una plataforma para entregar tareas. Que evalúe la **usabilidad**, con supuestos, subcaracterísticas y una métrica por cada una.
