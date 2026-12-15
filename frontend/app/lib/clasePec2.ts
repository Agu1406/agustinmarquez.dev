/**
 * Contenido temporal de la clase PEC-2 (proyector). Noindex.
 * Ejemplo didáctico para David — no es la entrega UNED.
 */

export const CLASE_PEC2 = {
  title: "PEC-2 Calidad del Software",
  lead:
    "Paso a paso, nivel claro: qué medir, por qué importa y cómo poner números. Ejemplo de clase para explicar; no se entrega tal cual.",
  avisoTitulo: "Ejemplo de clase",
  avisoCuerpo:
    "David no entrega esta página a la UNED. Sirve para entender el método. Él reescribe con sus palabras y sus números. La PEC prohíbe elaborar la práctica con IA.",
  subcaracteristicas: [
    {
      caracteristica: "Capacidad de interacción",
      sub: "Reconocibilidad de la adecuación",
      cristiano:
        "Que se vea de un vistazo si este formulario es el que necesitas (y no otro).",
    },
    {
      caracteristica: "Mantenibilidad",
      sub: "Reusabilidad",
      cristiano: "Reutilizar bloques ya validados en vez de inventar cada formulario desde cero.",
    },
    {
      caracteristica: "Flexibilidad",
      sub: "Reemplazabilidad",
      cristiano:
        "Poder cambiar un módulo (p. ej. la firma electrónica) sin romper todo el hospital.",
    },
  ],
  empresa: {
    nombre: "ClinicForm Kits S.L.",
    queHace:
      "Vende kits de formularios clínicos y consentimientos digitales a hospitales (varios centros, cambios de proveedor).",
    herramienta: "FormFit Hub",
    finalidad:
      "Catálogo de formularios con vista previa del propósito, biblioteca de bloques reutilizables y conectores que se pueden sustituir (firma, almacén).",
  },
  criticas: [
    {
      titulo: "Reconocibilidad",
      texto:
        "Si el clínico abre el consentimiento equivocado, hay riesgo legal y sanitario. No es «que quede bonito»: es no firmar el documento malo.",
    },
    {
      titulo: "Reusabilidad",
      texto:
        "Sin bloques reutilizables, cada hospital reinventaría formularios: más errores y retrasos. El negocio no escala.",
    },
    {
      titulo: "Reemplazabilidad",
      texto:
        "Si no puedes cambiar el módulo de firma o el propio Hub, el hospital queda atrapado o con huecos de cumplimiento.",
    },
  ],
  definir: [
    {
      titulo: "Qué se evalúa",
      texto:
        "FormFit Hub, solo en esas tres subcaracterísticas. Meta: ¿vale para un piloto en hospitales?",
    },
    {
      titulo: "Nivel de rigor",
      texto:
        "Medición repetible en laboratorio + prueba con usuarios. No es una certificación completa.",
    },
    {
      titulo: "Quién interviene",
      texto:
        "Solicitante (ClinicForm), evaluador externo, desarrolladores, clínicos de prueba.",
    },
    {
      titulo: "Alcance",
      texto:
        "Incluye catálogo, bloques y cambio de conector de firma en preproducción. Fuera: revisar textos legales uno a uno, carga masiva, seguridad total.",
    },
  ],
  metricas: [
    {
      sub: "Reconocibilidad",
      nombre: "Tasa R",
      formula: "R = (elecciones correctas en ≤ 10 s / total de intentos) × 100",
      umbral: "≥ 90 % aceptable · 80–90 % condicionado · < 80 % no aceptable",
      herramienta: "Prueba de tarea + registro de clics/tiempos (sin marcas comerciales)",
    },
    {
      sub: "Reusabilidad",
      nombre: "Ratio U",
      formula: "U = bloques reutilizados / bloques totales en formularios nuevos",
      umbral: "≥ 0,70 aceptable · 0,50–0,70 condicionado · < 0,50 no aceptable",
      herramienta: "Inventario de composición de plantillas + recuento",
    },
    {
      sub: "Reemplazabilidad",
      nombre: "Índice S",
      formula: "S baja si hay muchos fallos u horas al cambiar el conector de firma",
      umbral: "≥ 0,80 aceptable · 0,60–0,80 condicionado · < 0,60 no aceptable",
      herramienta: "Checklist de integración + registro de esfuerzo",
    },
  ],
  ejemplo: {
    titulo: "Ejemplo con números (métrica R)",
    pasos: [
      "36 intentos (12 usuarios × 3 tareas).",
      "31 aciertos en 10 segundos o menos.",
      "R = 31 / 36 × 100 ≈ 86,1 %.",
      "Según umbral: condicionado (entre 80 y 90).",
      "Decisión: no piloto completo a tres centros; mejorar etiquetas y repetir la prueba.",
    ],
    limite:
      "Muestra pequeña y laboratorio ≠ planta real. Solo mide reconocimiento en el catálogo, no la calidad del texto del formulario.",
  },
  checklist: [
    "Pegar en la memoria el cálculo de su DNI (tabla del PDF).",
    "Reescribir empresa y herramienta con sus palabras (puede inspirarse aquí).",
    "Completar 25040 Actividad 1 y 2 con los nombres oficiales de las tareas.",
    "Cambiar los números del ejemplo práctico.",
    "Sin marcas comerciales de herramientas.",
    "Sin IA en la entrega. Máximo 10 páginas. Nombre PEC2_APELLIDOS_NOMBRE.pdf.",
  ],
  enlaces: [
    { label: "ISO 25000 (modelos)", href: "https://iso25000.com/" },
    {
      label: "ISO 25040",
      href: "https://iso25000.com/index.php/normas-iso-25000/iso-25040",
    },
    { label: "Analogía proceso (web)", href: "/proceso" },
    { label: "Analogía umbral (tests)", href: "/clases/java/test" },
  ],
} as const;
