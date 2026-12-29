import type { TeoriaBloque } from "./types";

export type SimulacroCalidad = {
  slug: "e01" | "e02" | "e03";
  titulo: string;
  resumen: string;
  enunciado: readonly TeoriaBloque[];
  pendiente: string;
  resuelto: readonly TeoriaBloque[];
};

const E01: SimulacroCalidad = {
  slug: "e01",
  titulo: "E01. Simulacro escrito",
  resumen:
    "ISO 9000, Seguridad en ISO 25010, Gestionar la calidad, DMAIC e Ishikawa.",
  enunciado: [
    {
      kind: "p",
      texto:
        "Duración: 2 horas. Total: 10 puntos. Sin calculadora programable. Caso propio de clase. No es un examen oficial.",
    },
    {
      kind: "p",
      texto: "Responde en orden. Escribe los supuestos que uses.",
    },
    { kind: "h3", texto: "Pregunta 1 (2 puntos)" },
    {
      kind: "p",
      texto:
        "Una empresa de mantenimiento de ascensores quiere orientar su gestión a la calidad. Describe los siete principios de gestión de la calidad de ISO 9000 y pon un ejemplo de esta empresa para cada uno.",
    },
    { kind: "h3", texto: "Pregunta 2 (2 puntos)" },
    {
      kind: "p",
      texto:
        "Un centro de salud usa una aplicación para pedir cita, ver resultados y renovar recetas. Dirección pide evaluar la característica Seguridad del modelo de calidad de producto de ISO/IEC 25010.",
    },
    {
      kind: "ol",
      items: [
        "Escribe los supuestos sobre el producto.",
        "Nombra y describe las subcaracterísticas de Seguridad.",
        "Define una métrica para cada subcaracterística y un ejemplo aplicado a esta aplicación.",
      ],
    },
    { kind: "h3", texto: "Pregunta 3 (2 puntos)" },
    {
      kind: "p",
      texto:
        "La misma aplicación de citas se está desarrollando como proyecto. El jefe de proyecto debe Gestionar la calidad según PMBOK 6.ª edición. Propón cinco herramientas y técnicas de ese proceso y aplica cada una al caso, con un ejemplo concreto.",
    },
    { kind: "h3", texto: "Pregunta 4 (2 puntos)" },
    {
      kind: "p",
      texto:
        "El laboratorio del centro de salud tarda de media 4 días en entregar un análisis urgente. El compromiso es 1 día. Hay 6 técnicos, un solo validador médico y las muestras llegan sin hora de entrada registrada.",
    },
    {
      kind: "p",
      texto: "Define cada fase de DMAIC y aplícala a este caso.",
    },
    { kind: "h3", texto: "Pregunta 5 (2 puntos)" },
    {
      kind: "p",
      texto:
        "En la farmacia del centro, varios frascos salen con la etiqueta de otro paciente.",
    },
    {
      kind: "ol",
      items: [
        "Explica qué es un diagrama de Ishikawa y para qué sirve.",
        "Enumera los pasos para construirlo.",
        "Dibuja el diagrama aplicado a este caso, con causas concretas.",
        "Indica tres causas raíz y una acción para cada una.",
      ],
    },
  ],
  pendiente: `Responde aquí. No mires el resuelto.

Pregunta 1
Principio y ejemplo:
1.
2.
3.
4.
5.
6.
7.

Pregunta 2
Supuestos:

Subcaracterísticas, métrica y ejemplo:

Pregunta 3
Herramienta y aplicación al caso:
1.
2.
3.
4.
5.

Pregunta 4
Define:

Measure:

Analyze:

Improve:

Control:

Pregunta 5
Teoría y pasos:

Diagrama (descríbelo o dibújalo aparte):

Causas raíz y acciones:`,
  resuelto: [
    {
      kind: "p",
      texto:
        "Modelo para corregir. No es la única redacción válida. Sí tiene que aparecer el método y el caso.",
    },
    { kind: "h3", texto: "Pregunta 1" },
    {
      kind: "ol",
      items: [
        "Enfoque al cliente: se mide el tiempo que el edificio está sin ascensor, porque eso es lo que nota el vecino.",
        "Liderazgo: dirección fija la meta de averías repetidas y la revisa cada mes.",
        "Compromiso de las personas: el técnico puede dejar el ascensor parado si ve un riesgo, sin que se le penalice.",
        "Enfoque a procesos: el aviso, la visita, la pieza y el cierre se tratan como un solo proceso.",
        "Mejora: cada mes se coge la avería que más se repite y se cambia el procedimiento.",
        "Decisiones basadas en evidencia: no se amplía la plantilla por impresión. Se mira el número de avisos fuera de plazo.",
        "Gestión de las relaciones: el proveedor de piezas recibe el recuento de piezas que fallan al montarlas.",
      ],
    },
    { kind: "h3", texto: "Pregunta 2" },
    {
      kind: "p",
      texto:
        "Supuestos: la aplicación guarda datos clínicos, el paciente entra con usuario propio, el médico ve solo a sus pacientes, y la evaluación es del software, no del centro físico.",
    },
    {
      kind: "ul",
      items: [
        "Confidencialidad: un paciente no ve resultados ajenos. Métrica: accesos a historias sin permiso. Objetivo: 0.",
        "Integridad: un resultado no cambia después de publicado. Métrica: resultados modificados sin rastro de auditoría. Objetivo: 0.",
        "No repudio: quien renueva una receta no puede negarlo. Métrica: porcentaje de renovaciones con usuario y hora. Objetivo: 100.",
        "Responsabilidad: cada cambio de cita queda ligado a una cuenta. Métrica: cambios sin usuario. Objetivo: 0.",
        "Autenticidad: entra quien dice ser. Métrica: intentos con credencial ajena bloqueados. Ejemplo: una contraseña filtrada no basta si hay segundo factor.",
      ],
    },
    { kind: "h3", texto: "Pregunta 3" },
    {
      kind: "ol",
      items: [
        "Auditoría de calidad: revisar si cada entrega de la app pasó la lista de pruebas de acceso a resultados, no programar la pantalla.",
        "Análisis de procesos: ver en qué paso del alta un paciente queda asignado al médico incorrecto.",
        "Resolución de problemas: un resultado de prueba se ve desde otra cuenta. Se busca la causa, se corrige y se repite la prueba.",
        "Lista de comprobación: usuario, rol, cierre de sesión, registro de acceso, antes de dar la entrega por buena.",
        "Ishikawa de «un paciente ve un resultado ajeno», para separar fallo de permiso, de sesión y de dato mal cargado.",
      ],
    },
    { kind: "h3", texto: "Pregunta 4" },
    {
      kind: "p",
      texto:
        "Define: el análisis urgente tarda 4 días y el compromiso es 1. Objetivo: bajar la media a 1 día en ocho semanas. Equipo: un técnico, el validador y recepción de muestras. Fuera de alcance: análisis no urgentes.",
    },
    {
      kind: "p",
      texto:
        "Measure: durante diez días se registra, en cada urgente, hora de entrada, hora de resultado y hora de validación. Línea base: media 4 días. También el porcentaje que pasa de 1 día.",
    },
    {
      kind: "p",
      texto:
        "Analyze: de esos 4 días, 2 son espera hasta que el validador mira el resultado, 1 es la muestra sin hora de entrada y 1 es el análisis. La causa principal es la validación con una sola persona, no la técnica del análisis.",
    },
    {
      kind: "p",
      texto:
        "Improve: se prueba, una semana, una segunda firma en turno de tarde y el registro de hora de entrada. Si la media baja, se extiende. Añadir técnicos sin tocar la validación no se elige, porque no ataca la causa principal.",
    },
    {
      kind: "p",
      texto:
        "Control: recepción publica cada día la media de urgentes. Responsable: el jefe de laboratorio. Si dos días la media supera 1 día, se revisa la cola de validación de ese día. Una vez al mes se mira la queja del centro de salud.",
    },
    { kind: "h3", texto: "Pregunta 5" },
    {
      kind: "p",
      texto:
        "Ishikawa ordena causas de un problema. El efecto va a la derecha. Sirve para no corregir a ciegas.",
    },
    {
      kind: "p",
      texto:
        "Pasos: efecto claro, espina, causas mayores, causas de primer y segundo nivel, causas raíz y acción.",
    },
    {
      kind: "p",
      texto:
        "Supuestos: dos auxiliares etiquetan, la impresora es compartida y el frasco se etiqueta después de llenarlo.",
    },
    {
      kind: "p",
      texto: "Efecto: frasco con la etiqueta de otro paciente.",
    },
    {
      kind: "figura",
      src: "/clases/calidad-software/ishikawa-etiqueta.svg",
      alt: "Diagrama de Ishikawa del frasco con la etiqueta de otro paciente",
      pie: "El diagrama se mira al llegar a la pregunta 5, no antes.",
    },
    {
      kind: "ul",
      items: [
        "Mano de obra: el auxiliar nuevo etiqueta un lote entero antes de pegar. Nadie coteja nombre y frasco.",
        "Maquinaria: la impresora atasca y saca dos etiquetas seguidas del paciente anterior.",
        "Método: no hay lectura del código del volante antes de pegar. Se etiqueta lejos del puesto de llenado.",
        "Material: etiquetas del rollo anterior se quedan pegadas en la mesa.",
        "Medio: el mostrador es estrecho y se mezclan frascos de dos pacientes.",
      ],
    },
    {
      kind: "p",
      texto:
        "Causas raíz: etiquetar por lotes, no cotejar el volante, e impresora que repite la etiqueta anterior. Acciones: un frasco cada vez, cotejo obligatorio del código, y limpieza de la impresora al cambiar de paciente.",
    },
  ],
};

const E02: SimulacroCalidad = {
  slug: "e02",
  titulo: "E02. Simulacro escrito",
  resumen: "PDCA, Usabilidad en ISO 25010, Controlar la calidad, DMAIC y Pareto.",
  enunciado: [
    {
      kind: "p",
      texto:
        "Duración: 2 horas. Total: 10 puntos. Sin calculadora programable. Caso propio de clase. No es un examen oficial.",
    },
    {
      kind: "p",
      texto: "Responde en orden. Escribe los supuestos que uses.",
    },
    { kind: "h3", texto: "Pregunta 1 (2 puntos)" },
    {
      kind: "p",
      texto:
        "Una empresa de autobuses urbanos tiene retrasos. El 50 por ciento ocurre en hora punta, el 30 por ciento por avería y el 20 por ciento por desvíos. Aplica PDCA a este caso. En cada fase, di una acción concreta y por qué pertenece a esa fase. Di también cómo medirías si la solución funcionó, antes de dejarla como norma.",
    },
    { kind: "h3", texto: "Pregunta 2 (2 puntos)" },
    {
      kind: "p",
      texto:
        "Una academia usa una plataforma para ver clases grabadas y entregar trabajos. Dirección pide evaluar la característica Usabilidad de ISO/IEC 25010.",
    },
    {
      kind: "ol",
      items: [
        "Escribe los supuestos.",
        "Nombra y describe las subcaracterísticas de Usabilidad.",
        "Define una métrica y un ejemplo de esta plataforma para cada una.",
      ],
    },
    { kind: "h3", texto: "Pregunta 3 (2 puntos)" },
    {
      kind: "p",
      texto:
        "El proyecto de esa plataforma debe Controlar la calidad según PMBOK 6.ª edición.",
    },
    {
      kind: "ol",
      items: [
        "Indica y explica cinco entradas del proceso.",
        "Indica y explica cinco herramientas y técnicas.",
        "Aplica entradas y herramientas al caso, con ejemplos concretos.",
      ],
    },
    { kind: "h3", texto: "Pregunta 4 (2 puntos)" },
    {
      kind: "p",
      texto:
        "La academia corrige los trabajos con 12 días de retraso. El compromiso es 5 días. Hay 4 tutores y la entrega llega por correo, sin registro común.",
    },
    {
      kind: "p",
      texto: "Define cada fase de DMAIC y aplícala a este caso.",
    },
    { kind: "h3", texto: "Pregunta 5 (2 puntos)" },
    {
      kind: "p",
      texto: "En un mes, secretaría registró 160 quejas de alumnos:",
    },
    {
      kind: "tabla",
      caption: "Quejas de la academia, total 160",
      columnas: ["Causa", "Quejas"],
      filas: [
        ["Corrección fuera de plazo", "64"],
        ["Vídeo que no carga", "40"],
        ["Duda sin respuesta en el foro", "24"],
        ["Nota mal publicada", "16"],
        ["Enlace de clase caducado", "10"],
        ["Otras", "6"],
      ],
    },
    {
      kind: "ol",
      items: [
        "Explica qué es un diagrama de Pareto y cuál es su objetivo.",
        "Construye la tabla ordenada, con porcentaje y acumulado.",
        "Dibuja el gráfico.",
        "Di qué causas se acercan al 80 por ciento.",
        "Propón dos acciones prioritarias.",
      ],
    },
  ],
  pendiente: `Responde aquí. No mires el resuelto.

Pregunta 1
Plan:

Do:

Check:

Act:

Cómo mido antes de estandarizar:

Pregunta 2
Supuestos:

Subcaracterísticas, métrica y ejemplo:

Pregunta 3
Entradas:

Herramientas:

Aplicación al caso:

Pregunta 4
Define:

Measure:

Analyze:

Improve:

Control:

Pregunta 5
Teoría:

Tabla:

Gráfico:

Causas del 80 por ciento:

Dos acciones:`,
  resuelto: [
    { kind: "p", texto: "Modelo para corregir." },
    { kind: "h3", texto: "Pregunta 1" },
    {
      kind: "p",
      texto:
        "Plan: el problema es el retraso. Meta: bajar los retrasos de hora punta, que son la mitad. Acción prevista: un autobús de refuerzo en las dos líneas con más retraso, y revisión de averías la noche anterior. Pertenece a Plan porque aún no se ha cambiado el servicio.",
    },
    {
      kind: "p",
      texto:
        "Do: durante tres semanas se pone el refuerzo solo en esas dos líneas y se anotan los retrasos. Es Do porque es la prueba, no la norma de toda la red.",
    },
    {
      kind: "p",
      texto:
        "Check: se compara el porcentaje de viajes con retraso, en esas líneas, antes y después. Si el retraso de hora punta baja y el de avería no, el refuerzo ayuda y la avería sigue. Check es medir contra la meta.",
    },
    {
      kind: "p",
      texto:
        "Act: si el dato mejora, el refuerzo pasa a norma en esas líneas. Si no mejora, se prueba otra acción. La avería se trata en otro ciclo, porque no era la causa que se atacó.",
    },
    {
      kind: "p",
      texto:
        "Antes de estandarizar: dos semanas más con el mismo refuerzo, midiendo el porcentaje de viajes puntuales. Si se mantiene la mejora, se deja fijo.",
    },
    { kind: "h3", texto: "Pregunta 2" },
    {
      kind: "p",
      texto:
        "Supuestos: el alumno entra con su usuario, ve vídeos y sube ficheros, y se evalúa la plataforma, no la calidad del temario.",
    },
    {
      kind: "ul",
      items: [
        "Reconocer adecuación: el alumno ve, sin preguntar, que ahí se entrega el trabajo. Métrica: porcentaje de alumnos nuevos que encuentran la entrega en el primer intento.",
        "Aprendibilidad: minutos hasta entregar el primer trabajo sin ayuda. Objetivo: menos de 10.",
        "Operabilidad: la entrega se puede hacer con teclado y con el lector de pantalla del centro. Métrica: tareas de entrega completadas solo con teclado.",
        "Protección frente a errores: si el fichero no es PDF, la plataforma lo dice antes de enviar. Métrica: envíos rechazados después de pulsar entregar, que podrían haberse avisado antes.",
        "Estética: la nota y la fecha límite se distinguen del resto. Métrica: alumnos que, en una prueba, señalan bien la fecha límite.",
        "Accesibilidad: contraste y texto alternativo en los controles de entrega. Métrica: controles sin nombre accesible. Objetivo: 0.",
      ],
    },
    { kind: "h3", texto: "Pregunta 3" },
    {
      kind: "p",
      texto:
        "Entradas posibles: plan de gestión de la calidad, métricas, entregables de la plataforma, datos de las pruebas, solicitudes de cambio aprobadas.",
    },
    {
      kind: "p",
      texto:
        "Herramientas posibles: pruebas, inspección, muestreo, listas de control, histograma de defectos, diagrama de control, análisis de causa raíz.",
    },
    {
      kind: "ul",
      items: [
        "Entregable: la versión que permite subir un PDF.",
        "Métrica: el trabajo subido queda guardado y visible para el tutor.",
        "Prueba: 40 entregas correctas y 10 con fichero vacío o de otro tipo.",
        "Resultado: 38 de 40 correctas quedan visibles. Las 10 incorrectas se rechazan. Dos correctas se pierden si el alumno cierra el navegador.",
        "El entregable no se verifica. Sale una solicitud de cambio para no perder la subida al cerrar.",
        "Lista de control: fichero guardado, aviso al alumno, aviso al tutor, reintento.",
      ],
    },
    { kind: "h3", texto: "Pregunta 4" },
    {
      kind: "p",
      texto:
        "Define: la corrección tarda 12 días y el compromiso es 5. Objetivo: media de 5 días en seis semanas. Equipo: dos tutores y secretaría. Fuera: el contenido del temario.",
    },
    {
      kind: "p",
      texto:
        "Measure: durante dos semanas se anota, en cada trabajo, fecha de entrega y fecha de corrección. Línea base: media 12 días.",
    },
    {
      kind: "p",
      texto:
        "Analyze: de esos 12 días, 7 son trabajos que nadie ve porque llegan a correos distintos, y 5 son la corrección en sí. La causa principal es que no hay una bandeja común.",
    },
    {
      kind: "p",
      texto:
        "Improve: piloto de dos semanas con una sola bandeja y un tutor de guardia. Si la media baja, se extiende. Contratar otro tutor sin juntar las entregas no se elige primero.",
    },
    {
      kind: "p",
      texto:
        "Control: secretaría publica cada lunes la media de días de corrección. Si una semana pasa de 5, se mira qué trabajos siguen en la bandeja. Responsable: el coordinador de tutores.",
    },
    { kind: "h3", texto: "Pregunta 5" },
    {
      kind: "p",
      texto:
        "Pareto ordena causas por frecuencia para priorizar. El objetivo es ver cuáles concentran el problema.",
    },
    {
      kind: "p",
      texto: "Total: 64 + 40 + 24 + 16 + 10 + 6 = 160.",
    },
    {
      kind: "tabla",
      caption: "Pareto de la academia, total 160",
      columnas: ["Causa", "Quejas", "%", "% acumulado"],
      filas: [
        ["Corrección fuera de plazo", "64", "40,0", "40,0"],
        ["Vídeo que no carga", "40", "25,0", "65,0"],
        ["Duda sin respuesta en el foro", "24", "15,0", "80,0"],
        ["Nota mal publicada", "16", "10,0", "90,0"],
        ["Enlace de clase caducado", "10", "6,25", "96,25"],
        ["Otras", "6", "3,75", "100,0"],
      ],
    },
    {
      kind: "figura",
      src: "/clases/calidad-software/pareto-academia.svg",
      alt: "Diagrama de Pareto de las quejas de la academia",
      pie: "Barras de quejas y línea de porcentaje acumulado. El corte del 80 por ciento cae en el foro.",
    },
    {
      kind: "p",
      texto:
        "Las tres primeras suman el 80 por ciento: plazo de corrección, vídeo y foro.",
    },
    {
      kind: "p",
      texto:
        "Acción 1: bandeja única de entregas y recuento semanal de correcciones fuera de plazo. Acción 2: comprobar cada lunes que los vídeos de la semana cargan, y asignar un tutor de foro con plazo de respuesta de 48 horas.",
    },
    {
      kind: "p",
      texto:
        "La nota mal publicada se mira después, aunque también importa. No es de las que más quejas acumulan.",
    },
  ],
};

const E03: SimulacroCalidad = {
  slug: "e03",
  titulo: "E03. Simulacro escrito",
  resumen:
    "No conformidades, Fiabilidad en ISO 25010, Planificar la calidad, salidas DMAIC e Ishikawa.",
  enunciado: [
    {
      kind: "p",
      texto:
        "Duración: 2 horas. Total: 10 puntos. Sin calculadora programable. Caso propio de clase. No es un examen oficial.",
    },
    {
      kind: "p",
      texto: "Responde en orden. Escribe los supuestos que uses.",
    },
    { kind: "h3", texto: "Pregunta 1 (2 puntos)" },
    {
      kind: "p",
      texto:
        "Un laboratorio que calibra básculas entrega certificados con errores de número de serie. Redacta un procedimiento de control de no conformidades, acciones correctivas y preventivas.",
    },
    {
      kind: "ol",
      items: [
        "Define corrección, no conformidad, acción correctiva y acción preventiva.",
        "Desarrolla el procedimiento: cómo se origina, cómo se detecta, cómo se registra y cómo se trata la no conformidad, y cómo se cierran las acciones correctivas y preventivas.",
      ],
    },
    { kind: "h3", texto: "Pregunta 2 (2 puntos)" },
    {
      kind: "p",
      texto:
        "Una cooperativa usa un programa para pesar la aceituna, asignar el lote y pagar al socio. Dirección pide evaluar la característica Fiabilidad de ISO/IEC 25010.",
    },
    {
      kind: "ol",
      items: [
        "Escribe los supuestos.",
        "Nombra y describe las subcaracterísticas de Fiabilidad.",
        "Define una métrica y un ejemplo de este programa para cada una.",
      ],
    },
    { kind: "h3", texto: "Pregunta 3 (2 puntos)" },
    {
      kind: "p",
      texto:
        "La cooperativa encarga una versión nueva del programa. Ya existe la versión vieja, que pierde pesadas si se corta la luz. Como jefe de proyecto, debes Planificar la gestión de la calidad según PMBOK 6.ª edición.",
    },
    {
      kind: "ol",
      items: [
        "Indica las entradas principales del proceso.",
        "Indica las herramientas y técnicas.",
        "Indica las salidas.",
        "Aplica entradas, herramientas y salidas al caso, teniendo en cuenta que ya existe la versión vieja.",
      ],
    },
    { kind: "h3", texto: "Pregunta 4 (2 puntos)" },
    {
      kind: "p",
      texto:
        "Estas salidas salen de un proyecto DMAIC. Di a qué fase o fases corresponde cada una y justifica. Antes, define cada fase en una o dos frases.",
    },
    {
      kind: "ol",
      items: [
        "Acta de constitución del equipo y enunciado del problema.",
        "Línea base de defectos por cada mil piezas.",
        "Causa verificada de la variación.",
        "Piloto de la solución en una línea.",
        "Procedimiento nuevo y revisión mensual del indicador.",
      ],
    },
    {
      kind: "p",
      texto:
        "Después aplica DMAIC a este caso: en la báscula de la cooperativa, el 6 por ciento de los tickets sale con el peso distinto al del albarán. La meta es bajar al 1 por ciento en tres meses.",
    },
    { kind: "h3", texto: "Pregunta 5 (2 puntos)" },
    {
      kind: "p",
      texto:
        "En el patio de la cooperativa, varios tickets salen con el socio equivocado.",
    },
    {
      kind: "ol",
      items: [
        "Explica qué es un diagrama de Ishikawa y para qué sirve.",
        "Enumera los pasos.",
        "Dibuja el diagrama con causas concretas.",
        "Indica tres causas raíz y una acción para cada una.",
      ],
    },
  ],
  pendiente: `Responde aquí. No mires el resuelto.

Pregunta 1
Definiciones:

Procedimiento:

Pregunta 2
Supuestos:

Subcaracterísticas, métrica y ejemplo:

Pregunta 3
Entradas:

Herramientas:

Salidas:

Aplicación al caso:

Pregunta 4
Definición de las fases:

Salida y fase:
1.
2.
3.
4.
5.

Aplicación al caso:

Pregunta 5
Teoría y pasos:

Diagrama:

Causas raíz y acciones:`,
  resuelto: [
    { kind: "p", texto: "Modelo para corregir." },
    { kind: "h3", texto: "Pregunta 1" },
    {
      kind: "ul",
      items: [
        "No conformidad: no se cumple un requisito. El certificado lleva un número de serie que no es el de la báscula calibrada.",
        "Corrección: se actúa sobre ese certificado. Se anula, se emite el correcto y se avisa al cliente.",
        "Acción correctiva: se quita la causa para que no se repita. Si la causa es copiar el número a mano, se pasa a leer el código de la báscula.",
        "Acción preventiva: se actúa antes del fallo. Si va a entrar un técnico nuevo, se le forma en el registro del número de serie antes de que firme certificados.",
      ],
    },
    {
      kind: "ol",
      items: [
        "Puede abrirla el cliente, una auditoría o el propio técnico.",
        "Se registra fecha, báscula, requisito roto y evidencia.",
        "Se corrige el certificado ya emitido.",
        "Se busca la causa.",
        "Se asigna acción correctiva, responsable y fecha.",
        "Se comprueba, en los certificados siguientes, que el número de serie coincide.",
        "Si solo hay un riesgo, sin fallo aún, se abre acción preventiva.",
        "Se cierra cuando la comprobación está hecha y registrada.",
      ],
    },
    { kind: "h3", texto: "Pregunta 2" },
    {
      kind: "p",
      texto:
        "Supuestos: el programa corre en el puesto de báscula, guarda la pesada y el pago, y a veces se corta la luz. Se evalúa el software, no la báscula física.",
    },
    {
      kind: "ul",
      items: [
        "Madurez: el programa no falla en uso normal. Métrica: pesadas perdidas por cada cien, en una semana.",
        "Disponibilidad: está usable cuando llega el socio. Métrica: porcentaje de horas de patio en que se puede pesar. Objetivo: 99.",
        "Tolerancia a fallos: si se corta la red, la pesada ya hecha no desaparece. Métrica: pesadas recuperadas tras un corte, sobre pesadas en curso.",
        "Capacidad de recuperación: tras el corte, el puesto vuelve a operar. Métrica: minutos hasta poder registrar otra pesada. Ejemplo: tras un corte, el programa reabre la última pesada no cerrada.",
      ],
    },
    { kind: "h3", texto: "Pregunta 3" },
    {
      kind: "p",
      texto:
        "Entradas: acta del proyecto, requisitos, riesgos (el corte de luz), interesados, lecciones de la versión vieja.",
    },
    {
      kind: "p",
      texto:
        "Herramientas: entrevistas a los pesadores, coste de la calidad, diagrama del flujo de pesada, planificación de pruebas de corte de luz, reuniones.",
    },
    {
      kind: "p",
      texto: "Salidas: plan de gestión de la calidad, métricas y actualizaciones.",
    },
    {
      kind: "p",
      texto:
        "Aplicación: la versión vieja ya demuestra el fallo. El plan nuevo exige que una pesada confirmada quede guardada aunque se corte la luz. Métrica: pesadas recuperadas tras un corte de prueba. La prueba se planifica antes de programar, no al final. Coste de la calidad: repetir el pago mal hecho cuesta más que guardar la pesada en local. Salida: métrica «cero pesadas confirmadas perdidas en la prueba de corte», con responsable de la prueba.",
    },
    { kind: "h3", texto: "Pregunta 4" },
    {
      kind: "ul",
      items: [
        "Define: problema, objetivo y equipo.",
        "Measure: qué se mide y valor de partida.",
        "Analyze: causa comprobada.",
        "Improve: solución probada.",
        "Control: la mejora se mantiene.",
      ],
    },
    {
      kind: "ol",
      items: [
        "Define. El acta y el problema abren el proyecto.",
        "Measure. La línea base es una medida, todavía no una causa.",
        "Analyze. La causa verificada sale de analizar los datos.",
        "Improve. El piloto prueba la solución.",
        "Control. El procedimiento nuevo y la revisión mensual sostienen la mejora. El procedimiento nuevo también puede citarse como salida de Improve, si se justifica que es el estándar que deja la mejora. En este modelo lo pongo en Control porque el enunciado añade la revisión mensual.",
      ],
    },
    {
      kind: "p",
      texto:
        "Define: el 6 por ciento de tickets no cuadra con el albarán. Meta: 1 por ciento en tres meses. Equipo: pesador, administrativo y responsable de báscula.",
    },
    {
      kind: "p",
      texto:
        "Measure: durante dos semanas se comparan 200 tickets con su albarán. Línea base: 6 de cada 100 no cuadran.",
    },
    {
      kind: "p",
      texto:
        "Analyze: en los descuadres, la mayoría tiene el peso tecleado a mano después de imprimir. La causa verificada es la transcripción, no la báscula.",
    },
    {
      kind: "p",
      texto:
        "Improve: piloto de una semana en la que el ticket toma el peso de la báscula y no se puede reescribir. Se vuelve a medir el porcentaje.",
    },
    {
      kind: "p",
      texto:
        "Control: cada viernes se mira el porcentaje de descuadres. Responsable: el administrativo. Si una semana pasa del 1 por ciento, se revisan los tickets de esa semana. El bloqueo de reescritura queda en el procedimiento del puesto.",
    },
    { kind: "h3", texto: "Pregunta 5" },
    {
      kind: "p",
      texto:
        "Ishikawa busca causas de un efecto concreto. El efecto va a la derecha.",
    },
    {
      kind: "p",
      texto:
        "Pasos: efecto, espina, causas mayores, causas menores, causas raíz y acción.",
    },
    {
      kind: "p",
      texto:
        "Supuestos: dos pesadores, tarjeta de socio y ticket impreso al cerrar la pesada.",
    },
    {
      kind: "p",
      texto: "Efecto: ticket con el socio equivocado.",
    },
    {
      kind: "figura",
      src: "/clases/calidad-software/ishikawa-socio.svg",
      alt: "Diagrama de Ishikawa del ticket con el socio equivocado",
      pie: "El diagrama se mira al llegar a la pregunta 5, no antes.",
    },
    {
      kind: "ul",
      items: [
        "Mano de obra: el pesador nuevo elige el socio de la lista sin mirar la matrícula.",
        "Maquinaria: el lector de tarjeta falla y se busca el socio a mano, por un nombre parecido.",
        "Método: si el socio no lleva tarjeta, no hay segunda comprobación con el DNI.",
        "Material: hay tarjetas viejas de socios que ya no están de alta y siguen leyéndose.",
        "Medio: en hora punta hay dos remolques a la vez y las tarjetas se cambian de mano.",
      ],
    },
    {
      kind: "p",
      texto:
        "Causas raíz: búsqueda por nombre parecido, falta de segunda comprobación y tarjetas de baja que siguen activas. Acciones: si falla el lector, confirmar matrícula y DNI, bloquear tarjetas de baja, y no cerrar el ticket sin mostrar el nombre en pantalla grande.",
    },
  ],
};

const SIMULACROS: readonly SimulacroCalidad[] = [E01, E02, E03];

export function listarSimulacrosCalidad(): readonly SimulacroCalidad[] {
  return SIMULACROS;
}

export function getSimulacroCalidad(
  slug: string,
): SimulacroCalidad | undefined {
  return SIMULACROS.find((pack) => pack.slug === slug);
}
