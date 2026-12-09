import { PYTHON_EVALUACIONES } from "../pythonEvaluaciones";
import type {
  TeoriaBloque,
  TeoriaEvaluacion,
  TeoriaNivel,
  TeoriaTema,
  TeoriaTemario,
} from "../types";

function temaUt(opts: {
  slug: string;
  orden: number;
  titulo: string;
  resumen: string;
  unidad: string;
  evaluacion: TeoriaEvaluacion;
  nivel: TeoriaNivel;
  lecturaMin: number;
  puntos: readonly string[];
  codigo?: { archivo: string; codigo: string };
}): TeoriaTema {
  const bloques: TeoriaBloque[] = [
    { kind: "p", texto: opts.resumen },
    {
      kind: "nota",
      titulo: "Material de aula",
      texto:
        "El detalle (teoría ejecutable, pendientes y resueltos) está en material/python del monorepo. Esta página es el mapa web del bloque.",
    },
    { kind: "h3", texto: "En esta unidad" },
    { kind: "ul", items: [...opts.puntos] },
  ];
  if (opts.codigo) {
    bloques.push({ kind: "h3", texto: "Ejemplo mínimo" });
    bloques.push({
      kind: "code",
      archivo: opts.codigo.archivo,
      codigo: opts.codigo.codigo,
    });
  }
  return {
    slug: opts.slug,
    orden: opts.orden,
    titulo: opts.titulo,
    resumen: opts.resumen,
    nivel: opts.nivel,
    lecturaMin: opts.lecturaMin,
    evaluacion: opts.evaluacion,
    unidad: opts.unidad,
    bloques,
  };
}

/**
 * Temario web de Python (manual, oleada flagship). Detalle denso en material/python.
 */
export const temarioPython: TeoriaTemario = {
  slug: "python",
  titulo: "Python",
  descripcion:
    "Python 3 con paridad pedagógica al módulo de programación: fundamentos, colecciones, POO, persistencia, Flask intro y funcional. Alineado con material/python.",
  evaluaciones: PYTHON_EVALUACIONES,
  alcanceLead:
    "Tres evaluaciones (EV1–EV3) espejo del material de aula (RD 566/2024 como referencia). Abajo, el mapa publicado en la web.",
  temas: [
    temaUt({
      slug: "fundamentos-python",
      orden: 1,
      evaluacion: "EV1",
      unidad: "UT1 · Fundamentos Python",
      titulo: "Fundamentos y entorno",
      resumen:
        "Entorno Python 3, tipos básicos, print/input y el estilo de programas de aula.",
      nivel: "Principiante",
      lecturaMin: 20,
      puntos: [
        "python --version y ejecución de scripts",
        "int, float, str, bool",
        "Comentarios y nombres claros",
      ],
      codigo: {
        archivo: "hola.py",
        codigo: `def main():
    print("Hola Python")


if __name__ == "__main__":
    main()`,
      },
    }),
    temaUt({
      slug: "control-flujo-python",
      orden: 2,
      evaluacion: "EV1",
      unidad: "UT2 · Control de flujo y funciones",
      titulo: "Control de flujo y funciones",
      resumen:
        "Condicionales, bucles, def y validación de entrada desde teclado.",
      nivel: "Principiante",
      lecturaMin: 25,
      puntos: [
        "if / elif / else",
        "for y while",
        "def, return y parámetros",
      ],
    }),
    temaUt({
      slug: "strings-python",
      orden: 3,
      evaluacion: "EV1",
      unidad: "UT3 · Strings",
      titulo: "Strings",
      resumen:
        "Índices, inmutabilidad, métodos, f-strings y join en ejercicios de clase.",
      nivel: "Principiante",
      lecturaMin: 20,
      puntos: [
        "Rebanadas [inicio:fin]",
        "upper, split, strip",
        "f-strings y formato :<^>",
      ],
    }),
    temaUt({
      slug: "colecciones-python",
      orden: 4,
      evaluacion: "EV2",
      unidad: "UT4 · Colecciones",
      titulo: "Colecciones y datos",
      resumen:
        "list, tuple, dict; intro a NumPy/pandas cuando el temario de aula lo incluye.",
      nivel: "Intermedio",
      lecturaMin: 30,
      puntos: [
        "listas mutables y comprensión básica",
        "tuplas e inmutabilidad",
        "dict por clave; NumPy/pandas en material/python",
      ],
      codigo: {
        archivo: "listas_demo.py",
        codigo: `def main():
    notas = [7, 8, 9]
    notas.append(10)
    for n in notas:
        print(n, end=" ")
    print()


if __name__ == "__main__":
    main()`,
      },
    }),
    temaUt({
      slug: "poo-io-python",
      orden: 5,
      evaluacion: "EV2",
      unidad: "UT5 · POO, excepciones e I/O",
      titulo: "POO, excepciones e I/O",
      resumen:
        "Clases, try/except, ficheros de texto y casos tipo examen UMH/CES.",
      nivel: "Intermedio",
      lecturaMin: 30,
      puntos: [
        "class, __init__, self",
        "try / except / finally",
        "open y with para texto",
      ],
    }),
    temaUt({
      slug: "poo-avanzada-python",
      orden: 6,
      evaluacion: "EV3",
      unidad: "UT6 · POO avanzada",
      titulo: "Herencia y ABC",
      resumen:
        "Herencia, polimorfismo y clases abstractas (ABC) con prácticas CES.",
      nivel: "Avanzado",
      lecturaMin: 25,
      puntos: [
        "super() y override",
        "ABC / @abstractmethod",
        "Cuándo preferir composición",
      ],
    }),
    temaUt({
      slug: "persistencia-python",
      orden: 7,
      evaluacion: "EV3",
      unidad: "UT7 · Persistencia",
      titulo: "SQLite y persistencia",
      resumen:
        "Acceso a SQLite desde Python: conexión, consultas y patrones de aula.",
      nivel: "Avanzado",
      lecturaMin: 20,
      puntos: [
        "sqlite3.connect",
        "execute / fetchall",
        "Cerrar o usar context managers",
      ],
    }),
    temaUt({
      slug: "flask-python",
      orden: 8,
      evaluacion: "EV3",
      unidad: "UT8 · Frameworks web",
      titulo: "Flask intro",
      resumen: "Rutas y respuestas básicas con Flask (esqueleto de material/python).",
      nivel: "Avanzado",
      lecturaMin: 20,
      puntos: [
        "App Flask mínima",
        "Rutas @app.route",
        "Respuesta de texto/HTML simple",
      ],
    }),
    temaUt({
      slug: "funcional-python",
      orden: 9,
      evaluacion: "EV3",
      unidad: "UT9 · Programación funcional",
      titulo: "Lambdas y flujos",
      resumen:
        "Lambdas, map/filter y patrones tipo stream en ejercicios cortos.",
      nivel: "Avanzado",
      lecturaMin: 20,
      puntos: [
        "lambda en llamadas cortas",
        "map / filter / sorted key=",
        "Comprensiones cuando bastan",
      ],
    }),
  ],
};
