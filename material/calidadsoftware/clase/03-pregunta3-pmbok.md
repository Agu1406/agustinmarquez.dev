# Pregunta 3. PMBOK, calidad del proyecto

Leéis la pregunta. La resolvéis escribiendo. Hoy el orden es Gestionar, Controlar y Planificar. El libro pone primero Planificar porque sigue el ciclo del proyecto. En clase se empieza por Gestionar, que es donde más se confunde con implantar el producto.

El examen pide uno de estos tres procesos, 6.ª edición. A veces pide entradas, herramientas o salidas, y aplicarlo al caso.

Planificar mira el plan. Gestionar mira el proceso. Controlar mira el entregable. Si la respuesta es programar, comprar o instalar, se ha salido del proceso de calidad.

Caso común: una gestoría encarga una web para que el cliente suba nóminas. Hay una web vieja que pierde ficheros.

## Mapa

Planificar la gestión de la calidad: antes de ejecutar, se decide qué calidad se exige, cómo se medirá y cómo se asegurará.

Gestionar la calidad: el proyecto ya está en marcha. Se comprueba que se sigue el plan y se mejora el proceso. No se implanta el producto.

Controlar la calidad: sobre el entregable, se mide si cumple y se decide si se acepta o se corrige.

## Tres frases

Sin mirar la resolución, di qué hace cada proceso en esta gestoría.

Planificar:

Gestionar:

Controlar:

**Resolución del mapa.**

Planificar: se escribe el plan de calidad de la web de nóminas, con métricas, antes de programar.

Gestionar: durante el desarrollo se audita si cada entrega pasó la lista de permisos. No se instala el servidor.

Controlar: se prueban las subidas reales. Si se pierden ficheros, el entregable no se acepta y sale un cambio.

## B. Gestionar la calidad

**Pregunta.** Propón cinco herramientas y técnicas de Gestionar la calidad y aplica cada una al caso.

**Resolución.**

El proyecto ya está en marcha. Este proceso comprueba que se sigue el plan de calidad y mejora el proceso.

1. Auditoría de calidad: revisar si cada entrega de la subida de ficheros pasó la lista de comprobación del plan. No es instalar el servidor.
2. Análisis de procesos: el fallo está en que nadie revisa el permiso del fichero antes de dar la entrega por hecha.
3. Resolución de problemas: un fichero de prueba se pierde. Se busca la causa, se corrige el flujo y se repite la prueba.
4. Lista de comprobación: tamaño máximo, tipo de fichero, usuario correcto, aviso de subida completa.
5. Ishikawa de «un cliente ve la nómina de otro», para separar fallo de permiso, de sesión y de fichero mal guardado.

Salida que se puede citar: informe de calidad. En esta iteración, 2 de 20 pruebas de permiso fallaron. Queda una solicitud de cambio.

Si después quieres que lo haga solo: [`03-pregunta3-clinica.md`](03-pregunta3-clinica.md).

## C. Controlar la calidad

**Pregunta.** Indica cinco entradas y cinco herramientas de Controlar la calidad. Aplícalas al caso.

**Resolución.**

Entradas: plan de calidad, métricas, entregables, datos de las pruebas, solicitudes de cambio aprobadas.

Herramientas: inspección, pruebas, muestreo, listas de control, histograma, diagrama de control, análisis de causa raíz.

Aplicación: se prueban 50 subidas correctas y 10 con fichero prohibido. 48 de 50 correctas se guardan. Los 10 prohibidos se rechazan. Dos correctas fallan por corte de red y no hay reintento. El entregable aún no se verifica. Sale una solicitud de cambio para el reintento. La métrica del plan era el 100 por cien de subidas completas en prueba. No se cumple.

## A. Planificar la gestión de la calidad

**Pregunta.** Indica entradas, herramientas y técnicas, y salidas de Planificar la gestión de la calidad. Aplícalas al caso.

**Resolución.**

Entradas: acta de constitución, plan de dirección (alcance, requisitos, riesgos, interesados), documentos del proyecto, factores de la empresa y activos de procesos.

Herramientas: juicio de expertos, entrevistas, tormentas de ideas, benchmarking, coste-beneficio, coste de la calidad, diagramas de flujo, planificación de pruebas e inspecciones, reuniones.

Salidas: plan de gestión de la calidad, métricas de calidad, actualizaciones del plan y de los documentos.

Aplicación: se entrevista a la gestoría. Requisitos de calidad: el fichero no se pierde, la subida tarda menos de 5 segundos, solo el cliente y su gestor lo ven. Coste de la calidad: revisar permisos ahora cuesta menos que una fuga de nóminas. Métricas: porcentaje de subidas completas y tiempo de subida. Salida: plan de calidad de este proyecto, con esas métricas y quién revisa cada entrega. La web vieja entra como lección: el requisito nuevo es que una subida confirmada no se pierda.
