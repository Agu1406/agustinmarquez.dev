/**
 * Memoria PEC-2 (modelo de clase / proyector). noindex.
 * Escenario: SierraRide / LockOut Desk (no sanidad).
 * Cuerpo en tono de entregable de alumno. Grupos DNI: 25, 89, 75.
 * Copy de memoria sin punto y coma.
 */

export type Pec2FormulaKind = "R" | "PR" | "S" | "R_calc";

export const CLASE_PEC2 = {
  avisoLinea: "Modelo de clase (noindex). No es entrega a la UNED.",
  portada: {
    titulo: "PEC-2 — Evaluación de calidad de producto",
    asignatura: "Calidad del Software",
    titulación: "Grado en Ingeniería en Tecnologías de la Información — UNED",
    curso: "2026-2027",
    autor: "Ejemplo Didáctico",
    documento: "11258975L",
    fichero: "PEC2_EJEMPLO_DIDACTICO.pdf",
  },
  indice: [
    { id: "sec-1", label: "1. Identificación y selección de subcaracterísticas" },
    { id: "sec-2", label: "2. Planteamiento del problema" },
    { id: "sec-3", label: "3. Criticidad de las subcaracterísticas seleccionadas" },
    { id: "sec-4", label: "4. ISO/IEC 25040 — Actividad 1: Definir la evaluación" },
    { id: "sec-5", label: "5. ISO/IEC 25040 — Actividad 2: Diseñar la evaluación" },
    { id: "sec-6", label: "6. Ejemplo práctico de aplicación de una métrica" },
  ],
  identificacion: {
    intro:
      "A partir del documento identificativo 11258975L se han obtenido tres subcaracterísticas del modelo de calidad de producto ISO/IEC 25010, según el procedimiento descrito en el enunciado de la PEC-2.",
    pasos: [
      "Documento utilizado: 11258975L.",
      "Eliminación de letras: 11258975.",
      "Seis últimas cifras: 258975.",
      "Agrupación de dos en dos: 25, 89 y 75.",
      "Aplicación de la tabla de rangos del enunciado a cada grupo.",
    ],
    resultado:
      "Los grupos obtenidos corresponden a las siguientes características y subcaracterísticas, que constituyen el alcance de esta memoria:",
    filas: [
      {
        grupo: "25",
        caracteristica: "Capacidad de interacción",
        sub: "Reconocibilidad de la adecuación",
      },
      {
        grupo: "89",
        caracteristica: "Mantenibilidad",
        sub: "Reusabilidad",
      },
      {
        grupo: "75",
        caracteristica: "Flexibilidad",
        sub: "Reemplazabilidad",
      },
    ],
    nota:
      "No se han obtenido grupos repetidos. El resto de subcaracterísticas del modelo quedan fuera del alcance.",
  },
  problema: {
    empresaTitulo: "2.1. Empresa",
    empresa:
      "SierraRide Atracciones S.A. opera parques de atracciones en varias sedes (montañas rusas, norias, atracciones acuáticas). Su actividad combina la explotación comercial y el mantenimiento técnico de atracciones electromecánicas. Antes de intervenir, el personal de mantenimiento aplica un checklist de apagado seguro: cortar energías (eléctrica, hidráulica u otras), colocar un candado en el interruptor para impedir su reactivación accidental y colgar un aviso físico «no encender: hay alguien trabajando». Al finalizar el trabajo, un técnico autorizado firma la autorización de reinicio: se retiran candados y avisos y queda registrado quién autorizó volver a encender la atracción. Si se abre el checklist de otra atracción, se cortan o bloquean interruptores distintos de los necesarios: la máquina sobre la que se trabaja puede quedar sin asegurar, o el técnico cree que ya está segura cuando no lo está, y al tocarla con energía aún activa puede producirse electrocución, aplastamiento o movimiento inesperado de la atracción. Si además no es posible sustituir el módulo que identifica quién firmó la autorización de reinicio, se pierde el rastro exigido por inspección y seguro, con riesgo de parada de atracción y de responsabilidad legal.",
    herramientaTitulo: "2.2. Herramienta software: LockOut Desk",
    finalidad:
      "LockOut Desk es la plataforma con la que el personal de mantenimiento selecciona, previsualiza y despliega el checklist de apagado seguro o de puesta en servicio adecuado a cada atracción y tipo de intervención. Reutiliza bloques de pasos ya validados (aislamiento de energía, verificación de ausencia de tensión) y permite sustituir el módulo de identificación del técnico (credencial, PIN o firma de autorización de reinicio) sin reconstruir la integración con el inventario de atracciones ni con el sistema de órdenes de trabajo.",
    funcionesTitulo: "Funcionalidades relevantes",
    funciones: [
      "Muestra un listado de atracciones y tipos de trabajo, con un resumen del checklist antes de abrirlo, para comprobar que es el adecuado.",
      "Permite buscar y filtrar por sede del parque, por atracción y por clase de trabajo (eléctrico, hidráulico o inspección diaria).",
      "Guarda trozos de checklist reutilizables con número de versión (corte de energía, comprobación de que no queda tensión, aviso «no encender» y firma de autorización de reinicio).",
      "Incluye una pieza de software que identifica al técnico (tarjeta o PIN) y registra quién autorizó el reinicio. Esa pieza se puede cambiar de proveedor sin rehacer toda la aplicación.",
      "Guarda un historial de qué checklist se aplicó, qué versión de bloques se usó y qué técnico firmó, para inspección y seguro.",
    ],
    arquitecturaTitulo: "Arquitectura (resumen)",
    arquitectura: [
      "Aplicación en tableta o navegador web, usada en el taller o junto a la atracción.",
      "Servidor que almacena el catálogo de procedimientos y las versiones de los bloques.",
      "Módulo de identificación del técnico: contrato fijo hacia el resto del sistema, con implementaciones distintas según el proveedor de tarjetas o PIN, de modo que se pueda sustituir una por otra.",
      "Conexión con el inventario de atracciones y con el sistema de órdenes de trabajo.",
      "Equipo de taller (tableta o PC industrial). La lectura de tarjeta es opcional: el técnico también puede identificarse con PIN u otro medio.",
    ],
  },
  criticas: {
    intro:
      "En el contexto de LockOut Desk y del mantenimiento de atracciones de SierraRide, las tres subcaracterísticas seleccionadas son esenciales: su degradación implica daño concreto sobre personas, operación o cumplimiento normativo.",
    items: [
      {
        titulo: "3.1. Reconocibilidad de la adecuación",
        texto:
          "Si el técnico no identifica en un tiempo breve si el procedimiento corresponde al apagado eléctrico de la montaña rusa A o al de la atracción acuática B, puede intervenir con energías aún activas o con puntos de aislamiento incorrectos. El riesgo es de accidente grave. La posibilidad de reconocer de inmediato la adecuación del procedimiento a la atracción y al trabajo es, por tanto, condición de uso seguro.",
      },
      {
        titulo: "3.2. Reusabilidad",
        texto:
          "Sin bloques reutilizables y versionados, cada atracción o cada sede obligaría a redactar procedimientos desde cero. Se multiplicarían omisiones de pasos críticos, inconsistencias entre sedes y costes de mantenimiento documental. SierraRide no puede garantizar coherencia de seguridad multi-sede sin reutilizar componentes de procedimiento. La reusabilidad es crítica para la seguridad operativa y para el modelo de mantenimiento.",
      },
      {
        titulo: "3.3. Reemplazabilidad",
        texto:
          "Las sedes cambian de proveedor de credenciales o del sistema de firma de autorización de reinicio, o pueden exigir sustituir el propio LockOut Desk. Si el producto o su conector de identificación no pueden reemplazarse sin romper el inventario de atracciones y el historial de autorizaciones de reinicio, el parque queda atrapado o con huecos en el rastro de auditoría exigido por inspección y seguro. La reemplazabilidad es crítica ante auditorías y cambios de proveedor.",
      },
    ],
  },
  actividad1: {
    intro:
      "Se aplica el modelo de evaluación ISO/IEC 25040 asociado a ISO/IEC 25010. A continuación se desarrolla la Actividad 1 (Definir la evaluación). La Actividad 2 se presenta en el apartado siguiente.",
    tareas: [
      {
        titulo: "4.1. Establecer los requisitos de la evaluación",
        texto:
          "Se evaluará la calidad de producto de LockOut Desk respecto a las tres subcaracterísticas seleccionadas (grupos 25, 89 y 75), en un contexto de mantenimiento de atracciones que comprende la elección del checklist de apagado seguro, su despliegue y la sustitución del conector de identificación del técnico en entorno de prueba. El objetivo es decidir si el producto es aceptable para un piloto en tres sedes, conforme a los umbrales de la Actividad 2. Restricciones: sin intervención sobre atracciones en servicio con público. Datos de prueba en banco o atracción fuera de horario. Ventana de dos semanas de laboratorio y una semana de prueba de tarea con técnicos.",
      },
      {
        titulo: "4.2. Especificar los requisitos de la evaluación",
        texto:
          "Para cada subcaracterística se define una métrica primaria con umbral de aceptación (Actividad 2). El rigor es técnico intermedio: medición repetible, sin certificación formal completa. Criterio global: las tres métricas primarias en estado «aceptable». Si alguna resulta «no aceptable», no se autoriza el piloto.",
      },
      {
        titulo: "4.3. Identificar las partes de la evaluación",
        roles: [
          { rol: "Solicitante", quien: "Dirección de mantenimiento de SierraRide Atracciones S.A." },
          {
            rol: "Evaluador",
            quien: "Consultor de calidad externo (equipo de evaluación)",
          },
          {
            rol: "Desarrollador",
            quien: "Equipo LockOut Desk (builds, registros y código de conectores)",
          },
          {
            rol: "Usuario representativo",
            quien: "Doce técnicos de mantenimiento de tres sedes piloto",
          },
          {
            rol: "Producto bajo evaluación",
            quien: "LockOut Desk v1.x (catálogo, bloques, conector de identificación A)",
          },
        ],
      },
      {
        titulo: "4.4. Definir el alcance y el rigor",
        texto:
          "Alcance incluido: interfaz de catálogo y vista previa, biblioteca de bloques del checklist de apagado seguro, y sustitución del conector de identificación A por B en entorno de prueba previo a producción. Alcance excluido: redacción técnica completa de cada procedimiento mecánico, rendimiento bajo carga masiva, y evaluación de seguridad industrial completa del parque salvo lo imprescindible para la prueba. Rigor: protocolo de medición escrito, al menos dos repeticiones donde proceda, e informe con limitaciones explícitas.",
      },
    ],
  },
  actividad2: {
    intro:
      "Para cada subcaracterística se define una métrica primaria, los datos necesarios, el tipo de herramienta de obtención, las condiciones de medida y la regla de decisión.",
    metricas: [
      {
        sub: "Reconocibilidad de la adecuación",
        nombre: "Tasa de elección correcta a tiempo (R)",
        formulaKind: "R" as const satisfies Pec2FormulaKind,
        formulaExplicacion:
          "Se usa un porcentaje porque la pregunta es qué fracción de intentos elige el checklist correcto a tiempo. N_ok cuenta esos aciertos en 10 segundos o menos (tope operativo fijado para esta evaluación: si tarda más, el reconocimiento ya no se considera inmediato). N es el total de intentos. El resultado se multiplica por 100 para expresarlo en tanto por ciento. Los umbrales 90 % / 80 % son el criterio de aceptación del piloto definido en esta memoria.",
        datos: "Número de técnicos, aciertos y tiempos hasta la apertura.",
        herramienta:
          "Entorno de prueba de usabilidad con registro de clics y tiempos. Guion de tarea estandarizado.",
        condiciones:
          "Doce técnicos. Tres tareas cada uno. Pantalla de catálogo sin ayudas adicionales. Briefing máximo de dos minutos. Sin formación previa específica en LockOut Desk.",
        umbral:
          "R ≥ 90 %: aceptable. 80 % ≤ R < 90 %: condicionado. R < 80 %: no aceptable.",
      },
      {
        sub: "Reusabilidad",
        nombre: "Porcentaje de reutilización de bloques (PR)",
        formulaKind: "PR" as const satisfies Pec2FormulaKind,
        formulaExplicacion:
          "Se usa un porcentaje para medir cuánto del contenido de los procedimientos nuevos viene de bloques ya existentes frente a bloques escritos desde cero. B_re son los bloques reutilizados. B_tot es el total de bloques en esos procedimientos. En tanto por uno, U = B_re / B_tot. El umbral 70 % / 50 % es el criterio de aceptación de reutilización fijado para el piloto.",
        datos:
          "Inventario de bloques nuevos frente a reutilizados en diez procedimientos (checklist de apagado seguro o de puesta en servicio).",
        herramienta:
          "Análisis de composición de plantillas (metadatos de bloques) y hoja de recuento.",
        condiciones:
          "Diez procedimientos creados en el sprint de evaluación sobre la misma biblioteca versionada. Cada bloque reutilizado se cuenta una vez por procedimiento en el que aparece.",
        umbral:
          "PR ≥ 70 % (U ≥ 0,70): aceptable. 50 % ≤ PR < 70 %: condicionado. PR < 50 %: no aceptable.",
      },
      {
        sub: "Reemplazabilidad",
        nombre: "Índice de sustitución del conector (S)",
        formulaKind: "S" as const satisfies Pec2FormulaKind,
        formulaExplicacion:
          "Se usa un índice entre 0 y 1 para resumir lo costoso que resulta cambiar el conector de identificación: cuantos más fallos (F) y más horas de integración (H), más bajo es S. El coeficiente 0,1 convierte las horas en la misma escala que los fallos. F_max = 10 normaliza el resultado. Los umbrales 0,80 / 0,60 son el criterio de aceptación del cambio de conector en esta memoria.",
        datos: "Fallos del checklist de integración y horas de esfuerzo.",
        herramienta:
          "Checklist de pruebas de integración y registro de esfuerzo en entorno de prueba previo a producción.",
        condiciones:
          "Sustitución del conector de identificación A por B manteniendo la misma API. Un ciclo de ocho casos de prueba.",
        umbral:
          "S ≥ 0,80: aceptable. 0,60 ≤ S < 0,80: condicionado. S < 0,60: no aceptable.",
      },
    ],
    valoracion:
      "Cada métrica se clasifica en aceptable, condicionado o no aceptable según su umbral. La decisión de piloto exige las tres métricas en aceptable, o como máximo una en condicionado acompañada de un plan de mitigación escrito. Las herramientas se describen por tipo y capacidad.",
  },
  ejemplo: {
    intro:
      "El enunciado de la PEC-2 pide un ejemplo práctico aplicando una de las métricas ya diseñadas. Se elige la métrica R (tasa de elección correcta a tiempo) de la Actividad 2, asociada a la reconocibilidad de la adecuación (grupo 25), porque mide justo si el técnico abre a tiempo el checklist correcto en el catálogo de LockOut Desk. En los apartados siguientes se explica cómo se tomaron los datos, cómo se calculó R, qué dice el umbral sobre ese resultado y hasta dónde llega la conclusión.",
    tomaDatosTitulo: "6.1. Toma de datos",
    tomaDatos: [
      "Los participantes son doce técnicos de mantenimiento de las tres sedes piloto, los mismos usuarios representativos identificados en el apartado 4.3.",
      "Cada técnico realiza tres tareas distintas, una por tipo de checklist, para no medir un solo caso: abrir el checklist de apagado eléctrico de la montaña rusa Norte, abrir el checklist de inspección diaria de la noria y abrir el checklist de apagado hidráulico de la atracción acuática.",
      "En cada tarea el técnico mira el catálogo de LockOut Desk. Se cronometra desde que ve la pantalla hasta el clic con el que abre el procedimiento que cree correcto. Un observador anota si ese procedimiento es realmente el adecuado.",
      "Cada pareja técnico-tarea cuenta como un intento. Por tanto el número total de intentos es N = 12 técnicos × 3 tareas = 36. Ese N es el denominador de la fórmula de R definida en la Actividad 2.",
    ],
    datosTitulo: "6.2. Datos obtenidos",
    datos: [
      "Intentos totales: N = 36 (el valor del apartado 6.1).",
      "Elecciones correctas en 10 segundos o menos: N_ok = 31. El límite de 10 s es el que fija la definición de R en la Actividad 2.",
      "De los cinco intentos que no entran en N_ok: tres abrieron el checklist correcto pero fuera de plazo, y dos abrieron uno incorrecto.",
    ],
    calculoTitulo: "6.3. Cálculo",
    formulaKind: "R_calc" as const satisfies Pec2FormulaKind,
    calculoExplicacion:
      "La fórmula de la Actividad 2 es R = (N_ok / N) × 100. Se sustituyen los datos del apartado 6.2: N_ok = 31 y N = 36. Entonces R = (31 / 36) × 100 ≈ 86,1 %. Es decir, en torno al 86 % de los intentos eligieron el checklist correcto dentro del tiempo fijado.",
    decisionTitulo: "6.4. Criterio y decisión",
    decision:
      "Paso 1: el apartado 6.3 dio R ≈ 86,1 %. Paso 2: en la Actividad 2 el umbral de R dice que R ≥ 90 % es aceptable, que entre 80 % y 90 % es condicionado, y que por debajo de 80 % es no aceptable. Paso 3: 86,1 % está entre 80 y 90, así que el resultado de R es condicionado (no llega al 90 % que se pedía para aceptar sin reservas). Paso 4: la regla de piloto de esta memoria pide las tres métricas en aceptable, o como máximo una condicionada con plan de mitigación. Como R queda condicionada, no se autoriza el piloto completo en tres sedes. Sí se autoriza un piloto en una sola sede, tras mejorar los nombres del catálogo y la vista previa, y se repetirá la prueba hasta obtener R ≥ 90 %.",
    limitesTitulo: "6.5. Limitaciones",
    limites: [
      "La muestra de doce técnicos no representa todos los oficios ni sedes.",
      "El entorno de laboratorio o atracción fuera de servicio no reproduce las condiciones de un parque en horario comercial.",
      "El briefing de dos minutos puede sesgar el valor de R.",
      "La métrica no evalúa la corrección técnica del contenido del checklist de apagado, sino el reconocimiento de su adecuación en el catálogo.",
    ],
  },

  pie: {
    normas:
      "Referencias: familia ISO/IEC 25000 (iso25000.com), en particular ISO/IEC 25010 e ISO/IEC 25040, y material complementario UD2 de la asignatura.",
  },
} as const;
