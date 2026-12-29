import type { TeoriaTemario } from "../types";

/**
 * Destilado público de material/calidadsoftware/clase.
 * No incluye exámenes oficiales ni la corrección privada.
 */
export const temarioCalidadSoftware: TeoriaTemario = {
  slug: "calidad-software",
  titulo: "Calidad del Software",
  descripcion:
    "Apuntes para el examen de Calidad del Software: organización, ISO 25010, PMBOK, DMAIC, Ishikawa y Pareto.",
  temas: [
    {
      slug: "organizacion",
      orden: 1,
      titulo: "Calidad de la organización",
      resumen:
        "Principios ISO 9000, ciclo PDCA, conceptos de calidad y procedimiento de no conformidades.",
      nivel: "Principiante",
      lecturaMin: 20,
      bloques: [
        {
          kind: "p",
          texto:
            "La pregunta 1 del examen rota. Puede pedir los principios de ISO 9000, el ciclo PDCA aplicado a un caso, los conceptos de calidad o un procedimiento de no conformidades. Se lee el enunciado y se responde solo lo que pide.",
        },
        { kind: "h3", texto: "Siete principios de ISO 9000" },
        {
          kind: "ol",
          items: [
            "Enfoque al cliente: se mide lo que el cliente nota, no solo lo que conviene a la empresa.",
            "Liderazgo: dirección fija la meta y la revisa.",
            "Compromiso de las personas: quien ve un fallo puede pararlo, sin castigo.",
            "Enfoque a procesos: entrada, pasos y salida, no tareas sueltas.",
            "Mejora: cada periodo se revisa una causa y se cambia el procedimiento.",
            "Decisiones basadas en evidencia: se mira el recuento, no la impresión.",
            "Gestión de las relaciones: el proveedor recibe el dato de lo que llega mal.",
          ],
        },
        {
          kind: "nota",
          titulo: "En el examen",
          texto:
            "Nombra el principio y pon un ejemplo de la empresa del caso. La lista sola se queda corta.",
        },
        { kind: "h3", texto: "PDCA" },
        {
          kind: "ul",
          items: [
            "Plan: problema, meta y acción prevista. Todavía no se cambia el servicio.",
            "Do: se prueba en un alcance pequeño y se anota el dato.",
            "Check: se compara el dato con la meta. No basta con estar contentos.",
            "Act: si mejora, pasa a norma. Si no, se prueba otra acción.",
          ],
        },
        { kind: "h3", texto: "Conceptos" },
        {
          kind: "ul",
          items: [
            "Producto: lo que se entrega.",
            "Proceso: los pasos desde la entrada hasta la salida.",
            "Proyecto: un trabajo con fecha de fin.",
            "Procedimiento: el documento que dice cómo se hace.",
            "Requisito: lo que tiene que cumplirse.",
            "Control de la calidad: comprobar que el requisito se cumple.",
            "Mejora continua: mirar dónde falló y cambiar ese paso.",
          ],
        },
        { kind: "h3", texto: "No conformidades" },
        {
          kind: "p",
          texto:
            "Una no conformidad es un requisito incumplido. La corrección actúa sobre el fallo ya ocurrido. La acción correctiva quita la causa para que no se repita. La acción preventiva actúa sobre un riesgo que aún no ha fallado.",
        },
        {
          kind: "ol",
          items: [
            "Alguien abre la no conformidad: cliente, auditoría o el propio equipo.",
            "Se registra fecha, requisito y evidencia.",
            "Se corrige el efecto inmediato.",
            "Se busca la causa y se asigna la acción, con responsable y fecha.",
            "Se comprueba más adelante que no se repite. Solo entonces se cierra.",
          ],
        },
      ],
    },
    {
      slug: "iso-25010",
      orden: 2,
      titulo: "ISO/IEC 25010",
      resumen:
        "Calidad de producto software: característica, subcaracterísticas, métrica y ejemplo del caso.",
      nivel: "Intermedio",
      lecturaMin: 18,
      bloques: [
        {
          kind: "p",
          texto:
            "ISO/IEC 25010 describe la calidad del producto software. No es ISO 9001. Aquí se habla del producto, no de la empresa. Primero se escriben los supuestos. Luego la característica que pide el examen, sus subcaracterísticas, una métrica y un ejemplo del caso.",
        },
        { kind: "h3", texto: "Calidad de producto" },
        {
          kind: "ul",
          items: [
            "Adecuación funcional.",
            "Eficiencia de desempeño.",
            "Compatibilidad.",
            "Usabilidad.",
            "Fiabilidad.",
            "Seguridad.",
            "Mantenibilidad.",
            "Portabilidad.",
          ],
        },
        {
          kind: "p",
          texto:
            "Calidad de uso, solo si el enunciado la pide: eficacia, eficiencia, satisfacción, ausencia de riesgo y cobertura de contexto. No se mezcla con las ocho de producto si el examen habla de producto.",
        },
        { kind: "h3", texto: "Seguridad" },
        {
          kind: "ul",
          items: [
            "Confidencialidad: solo ve el dato quien debe.",
            "Integridad: el dato no se altera.",
            "No repudio: quien hizo la acción no puede negarla.",
            "Responsabilidad: cada acción queda ligada a una cuenta.",
            "Autenticidad: entra quien dice ser.",
          ],
        },
        { kind: "h3", texto: "Usabilidad" },
        {
          kind: "ul",
          items: [
            "Capacidad de reconocer su adecuación.",
            "Aprendibilidad.",
            "Operabilidad.",
            "Protección frente a errores de usuario.",
            "Estética de la interfaz.",
            "Accesibilidad.",
          ],
        },
        { kind: "h3", texto: "Fiabilidad" },
        {
          kind: "ul",
          items: [
            "Madurez.",
            "Disponibilidad.",
            "Tolerancia a fallos.",
            "Capacidad de recuperación.",
          ],
        },
        {
          kind: "nota",
          titulo: "Métrica",
          texto:
            "Cada subcaracterística lleva un recuento o una fórmula, un objetivo y un ejemplo del producto del caso. Si una métrica de seguridad falla, la característica no está cumplida aunque el resto funcione.",
        },
      ],
    },
    {
      slug: "pmbok-calidad",
      orden: 3,
      titulo: "PMBOK: calidad del proyecto",
      resumen:
        "Planificar, Gestionar y Controlar la calidad según PMBOK 6.ª edición, aplicado a un caso.",
      nivel: "Intermedio",
      lecturaMin: 20,
      bloques: [
        {
          kind: "p",
          texto:
            "El examen pide uno de estos tres procesos de la 6.ª edición. A veces pide entradas, herramientas o salidas, y aplicarlo al caso. Planificar mira el plan. Gestionar mira el proceso. Controlar mira el entregable. Si la respuesta es programar, comprar o instalar, se ha salido del proceso de calidad.",
        },
        { kind: "h3", texto: "Planificar la gestión de la calidad" },
        {
          kind: "p",
          texto:
            "Antes de ejecutar, se decide qué calidad se exige, cómo se medirá y cómo se asegurará.",
        },
        {
          kind: "ul",
          items: [
            "Entradas: acta, requisitos, riesgos, interesados y lecciones de un sistema anterior.",
            "Herramientas: entrevistas, coste de la calidad, diagrama de flujo y planificación de pruebas.",
            "Salidas: plan de gestión de la calidad y métricas.",
          ],
        },
        { kind: "h3", texto: "Gestionar la calidad" },
        {
          kind: "p",
          texto:
            "Durante el trabajo, se comprueba que se sigue el plan y se mejora el proceso. No se implanta el producto.",
        },
        {
          kind: "ul",
          items: [
            "Auditoría de calidad.",
            "Análisis de procesos.",
            "Resolución de problemas.",
            "Lista de comprobación.",
            "Ishikawa u otra representación de datos.",
          ],
        },
        { kind: "h3", texto: "Controlar la calidad" },
        {
          kind: "p",
          texto:
            "Sobre el entregable, se mide si cumple y se decide si se acepta o se corrige.",
        },
        {
          kind: "ul",
          items: [
            "Entradas: entregable, métricas, datos de prueba y plan de calidad.",
            "Herramientas: pruebas, inspección, muestreo, listas de control y análisis de causa.",
            "Salidas: medidas de control, entregable verificado o solicitud de cambio.",
          ],
        },
        {
          kind: "nota",
          titulo: "Aplicación",
          texto:
            "Cada herramienta lleva una frase del caso. Una lista sin el caso se queda corta cuando el enunciado dice aplicado.",
        },
      ],
    },
    {
      slug: "dmaic",
      orden: 4,
      titulo: "Six Sigma DMAIC",
      resumen:
        "Definir cada fase de DMAIC y aplicarla a un caso, con medida, causa y control.",
      nivel: "Intermedio",
      lecturaMin: 16,
      bloques: [
        {
          kind: "p",
          texto:
            "Si el examen pide definir cada fase y luego aplicarla, se escriben dos bloques. Primero la fase. Después la misma fase en el caso, con números, personas y una acción.",
        },
        {
          kind: "ul",
          items: [
            "Define: problema, objetivo medible, alcance y equipo.",
            "Measure: qué se mide, cómo y cuál es la línea base.",
            "Analyze: la causa principal, comprobada. La solución va después.",
            "Improve: se elige una solución, se prueba y se vuelve a medir.",
            "Control: métrica, responsable, umbral y qué hacer si el dato se tuerce.",
          ],
        },
        {
          kind: "nota",
          titulo: "Lo que suele faltar",
          texto:
            "Measure sin decir el reloj y los días. Analyze que ya compra la solución. Control sin responsable ni umbral.",
        },
        {
          kind: "p",
          texto:
            "A veces el examen da salidas de un proyecto y pide asignarlas a una fase. El acta abre Define. La línea base es Measure. La causa verificada es Analyze. El piloto es Improve. La revisión periódica es Control.",
        },
      ],
    },
    {
      slug: "ishikawa-pareto",
      orden: 5,
      titulo: "Ishikawa y Pareto",
      resumen:
        "Cuándo usar cada diagrama, cómo dibujarlo y cómo cerrar con causas y acciones.",
      nivel: "Intermedio",
      lecturaMin: 22,
      bloques: [
        {
          kind: "p",
          texto:
            "Si hay números de quejas, es Pareto. Si hay un defecto y no hay recuento, es Ishikawa. El dibujo solo no basta: hay que cerrar con causas y acciones.",
        },
        { kind: "h3", texto: "Ishikawa" },
        {
          kind: "p",
          texto:
            "El diagrama de causa-efecto ordena las posibles causas de un problema. El efecto va a la derecha. Una causa no es una pregunta. Se escribe el hecho.",
        },
        {
          kind: "ol",
          items: [
            "Efecto claro.",
            "Espina y recuadro a la derecha.",
            "De 3 a 6 causas mayores. En este examen, las 5M.",
            "Causas de primer nivel y, si aportan, de segundo.",
            "Causas raíz y una acción para cada una.",
          ],
        },
        {
          kind: "figura",
          src: "/clases/calidad-software/ishikawa-tapon.svg",
          alt: "Diagrama de Ishikawa del tapón mal cerrado en el envasado de zumo",
          pie: "Ejemplo de clase. El efecto va a la derecha. Las causas son del caso, no preguntas.",
        },
        { kind: "h3", texto: "Pareto" },
        {
          kind: "p",
          texto:
            "Pareto ordena las causas por frecuencia. Se suma el total, se ordena de mayor a menor, se calcula el porcentaje y el acumulado, y se dibujan barras y línea. Se mira dónde el acumulado se acerca al 80 por ciento.",
        },
        {
          kind: "tabla",
          caption: "Quejas de la biblioteca, total 250",
          columnas: ["Causa", "Quejas", "%", "% acumulado"],
          filas: [
            ["Espera larga en el préstamo", "90", "36,0", "36,0"],
            ["Libros mal colocados", "70", "28,0", "64,0"],
            ["Ruido en la sala", "40", "16,0", "80,0"],
            ["Web de reservas caída", "25", "10,0", "90,0"],
            ["Horario corto", "15", "6,0", "96,0"],
            ["Otras", "10", "4,0", "100,0"],
          ],
        },
        {
          kind: "figura",
          src: "/clases/calidad-software/pareto-biblioteca.svg",
          alt: "Diagrama de Pareto de las quejas de la biblioteca",
          pie: "Barras de quejas y línea de porcentaje acumulado. El corte del 80 por ciento cae en el ruido.",
        },
        {
          kind: "p",
          texto:
            "Las tres primeras causas suman el 80 por ciento. Las acciones van sobre esas causas. Las pequeñas se miran después.",
        },
      ],
    },
  ],
};
