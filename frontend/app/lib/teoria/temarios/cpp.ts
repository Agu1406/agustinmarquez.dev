import { CPP_EVALUACIONES } from "../cppEvaluaciones";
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
    {
      kind: "p",
      texto: opts.resumen,
    },
    {
      kind: "nota",
      titulo: "Material de aula",
      texto:
        "El detalle (teoría ejecutable, pendientes y resueltos) está en material/cpp del monorepo. Esta página es el mapa web del bloque.",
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
 * Temario web de C++ (manual, oleada flagship). Detalle denso en material/cpp.
 */
export const temarioCpp: TeoriaTemario = {
  slug: "cpp",
  titulo: "C++",
  descripcion:
    "C++17 con iostream y STL: fundamentos, memoria, colecciones, POO y un cierre con herencia, persistencia, SDL y lambdas. Alineado con material/cpp.",
  evaluaciones: CPP_EVALUACIONES,
  alcanceLead:
    "Tres evaluaciones (EV1–EV3) espejo del material de aula. Abajo, un resumen de cada bloque publicado en la web.",
  temas: [
    temaUt({
      slug: "fundamentos-cpp",
      orden: 1,
      evaluacion: "EV1",
      unidad: "UT1 · Fundamentos C++",
      titulo: "Fundamentos y entorno",
      resumen:
        "g++ con C++17, primer programa con iostream y tipos básicos que usamos en clase.",
      nivel: "Principiante",
      lecturaMin: 20,
      puntos: [
        "Compilar con g++ -std=c++17 -Wall",
        "main, cout y endl",
        "int, double, bool y estilo Scanner/teclado de aula",
      ],
      codigo: {
        archivo: "hola.cpp",
        codigo: `#include <iostream>
using namespace std;

int main() {
    cout << "Hola C++" << endl;
    return 0;
}`,
      },
    }),
    temaUt({
      slug: "control-flujo-cpp",
      orden: 2,
      evaluacion: "EV1",
      unidad: "UT2 · Control de flujo y funciones",
      titulo: "Control de flujo y funciones",
      resumen:
        "Condicionales, bucles y funciones con parámetros; base para el resto del curso.",
      nivel: "Principiante",
      lecturaMin: 25,
      puntos: [
        "if / else y switch",
        "for, while y do-while",
        "Funciones, prototipos y pasos por valor",
      ],
    }),
    temaUt({
      slug: "strings-cpp",
      orden: 3,
      evaluacion: "EV1",
      unidad: "UT3 · Strings",
      titulo: "Strings (std::string)",
      resumen:
        "Texto con std::string: índices, longitud, concatenación y lectura desde teclado.",
      nivel: "Principiante",
      lecturaMin: 20,
      puntos: [
        "string frente a C-string",
        "size, substr, find",
        "getline para líneas completas",
      ],
    }),
    temaUt({
      slug: "tipos-compuestos-cpp",
      orden: 4,
      evaluacion: "EV1",
      unidad: "UT4 · Tipos compuestos",
      titulo: "Enum, struct y referencias",
      resumen:
        "Tipos compuestos de Ev1: enumeraciones, estructuras y referencias (&).",
      nivel: "Principiante",
      lecturaMin: 20,
      puntos: [
        "enum class cuando conviene tipar estados",
        "struct con campos y uso en main",
        "Referencias para evitar copias innecesarias",
      ],
    }),
    temaUt({
      slug: "punteros-memoria-cpp",
      orden: 5,
      evaluacion: "EV2",
      unidad: "UT3 · Punteros y memoria",
      titulo: "Punteros y memoria dinámica",
      resumen:
        "Tras arrays: *, new, delete[], errores de memoria (U05) y struct con -> (U06).",
      nivel: "Intermedio",
      lecturaMin: 30,
      puntos: [
        "Puntero vs referencia (U01–U04)",
        "new / delete y new[] / delete[] emparejados",
        "nullptr, fugas y doble delete (U05)",
        "struct en heap con -> (U06)",
      ],
      codigo: {
        archivo: "new_array.cpp",
        codigo: `#include <iostream>
using namespace std;

int main() {
    int cantidad = 3;
    int* arr = new int[cantidad];
    arr[0] = 10;
    arr[1] = 20;
    arr[2] = 30;
    cout << arr[0] << " " << arr[1] << " " << arr[2] << endl;
    delete[] arr;
    arr = nullptr;
    return 0;
}`,
      },
    }),
    temaUt({
      slug: "colecciones-cpp",
      orden: 6,
      evaluacion: "EV2",
      unidad: "UT4 · Colecciones STL",
      titulo: "Colecciones STL",
      resumen:
        "array, vector, map y set: inserción, recorrido y cuándo elegir cada uno.",
      nivel: "Intermedio",
      lecturaMin: 30,
      puntos: [
        "vector como lista dinámica por defecto",
        "map y set para claves",
        "range-for e iteradores básicos",
      ],
      codigo: {
        archivo: "vector_demo.cpp",
        codigo: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> notas = {7, 8, 9};
    notas.push_back(10);
    for (int n : notas) {
        cout << n << " ";
    }
    cout << endl;
    return 0;
}`,
      },
    }),
    temaUt({
      slug: "poo-io-cpp",
      orden: 7,
      evaluacion: "EV2",
      unidad: "UT5 · POO, excepciones e I/O",
      titulo: "POO, excepciones e I/O",
      resumen:
        "Clases, constructores, try/catch y lectura/escritura de ficheros de texto.",
      nivel: "Intermedio",
      lecturaMin: 30,
      puntos: [
        "Clase, atributos y métodos",
        "try / catch / throw",
        "fstream para texto",
      ],
    }),
    temaUt({
      slug: "herencia-cpp",
      orden: 8,
      evaluacion: "EV3",
      unidad: "UT6 · POO avanzada",
      titulo: "Herencia y polimorfismo",
      resumen:
        "Herencia pública, override y uso polimórfico básico en ejercicios de aula.",
      nivel: "Avanzado",
      lecturaMin: 25,
      puntos: [
        "Clase base y derivada",
        "virtual / override",
        "Destructores virtuales cuando hay herencia",
      ],
    }),
    temaUt({
      slug: "persistencia-stl-cpp",
      orden: 9,
      evaluacion: "EV3",
      unidad: "UT7 · Persistencia STL",
      titulo: "Persistencia y STL",
      resumen:
        "Persistir datos con ficheros y apoyarse en contenedores/algoritmos de la biblioteca.",
      nivel: "Avanzado",
      lecturaMin: 20,
      puntos: [
        "Serializar registros en texto",
        "Algoritmos sort / find",
        "Límites del esqueleto actual en material/cpp",
      ],
    }),
    temaUt({
      slug: "sdl-cpp",
      orden: 10,
      evaluacion: "EV3",
      unidad: "UT8 · Frameworks (SDL)",
      titulo: "Introducción a SDL",
      resumen:
        "Ventana y bucle básico con SDL como práctica de entorno (equivalente pedagógico a un framework).",
      nivel: "Avanzado",
      lecturaMin: 20,
      puntos: [
        "Inicializar y cerrar SDL",
        "Bucle de eventos",
        "Enlace con los PDFs de práctica del material",
      ],
    }),
    temaUt({
      slug: "lambdas-cpp",
      orden: 11,
      evaluacion: "EV3",
      unidad: "UT9 · Programación funcional",
      titulo: "Lambdas y algoritmos",
      resumen:
        "Lambdas C++ y uso con algoritmos STL en ejercicios cortos de examen.",
      nivel: "Avanzado",
      lecturaMin: 20,
      puntos: [
        "Sintaxis [captures](args){ ... }",
        "for_each / transform",
        "Cuándo no forzar lambda",
      ],
    }),
  ],
};
