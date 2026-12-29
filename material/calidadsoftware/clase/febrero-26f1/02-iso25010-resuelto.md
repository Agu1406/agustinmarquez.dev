# Pregunta 2. ISO/IEC 25010. Seguridad. Resuelto

Modelo para corregir. Se mira después de escribir. Los supuestos pueden cambiar. Las métricas tienen que encajar con esos supuestos.

De dónde sale: el enunciado pide la característica Seguridad de ISO 25010 sobre Algora, con supuestos. La norma, en calidad de producto, da cinco subcaracterísticas de Seguridad. Cada una lleva nombre, descripción, métrica y ejemplo de esta plataforma.

## Supuestos

- Se evalúa Algora como producto software: web y acceso del alumno. No se evalúa el edificio ni el profesor.
- Hay cuentas de alumno, de profesor y de administración.
- En la plataforma hay datos personales, entregas, notas y el acceso a exámenes.
- Las videoclases, los foros y los exámenes pasan por la misma cuenta.
- El alumno entra con su usuario. El profesor ve solo los grupos que tiene asignados.

## Seguridad

1. **Confidencialidad.** Solo accede a un dato quien tiene permiso. Métrica: consultas a notas o entregas ajenas que el sistema no bloquea, en un mes. Objetivo: 0. Ejemplo: un alumno abre el examen de otro grupo y Algora lo niega.

2. **Integridad.** El dato no se altera sin autorización. Métrica: entregas o notas modificadas sin rastro de quién y cuándo. Objetivo: 0. Ejemplo: una tarea entregada no cambia después del cierre, salvo que el profesor deje constancia.

3. **No repudio.** Quien hace una acción no puede negarla después. Métrica: porcentaje de entregas y de entradas al examen con usuario y hora. Objetivo: 100. Ejemplo: el alumno no puede decir que no entregó si el registro guarda su cuenta y la hora.

4. **Responsabilidad.** Cada acción queda ligada a una cuenta. Métrica: acciones en foro, entrega o examen sin usuario identificado. Objetivo: 0. Ejemplo: un mensaje del foro sale con el nombre de la cuenta que lo escribió.

5. **Autenticidad.** Entra quien dice ser. Métrica: intentos con credencial ajena bloqueados. Ejemplo: una contraseña filtrada no basta si el examen exige un segundo factor.

Cierre: si una subcaracterística falla, la característica Seguridad no está cumplida aunque la videoclase se vea bien. Si el examen pide otra característica además, habría que nombrarla aparte. Aquí solo se pide Seguridad.
