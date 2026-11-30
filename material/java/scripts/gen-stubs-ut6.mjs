import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

function wipe(dir) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".java"))) fs.unlinkSync(path.join(dir, f));
}

function ensureTeoria(rel, className, main, doc) {
  const dir = path.join(root, rel);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir).filter((x) => /Intro/.test(x) && x.endsWith(".java"))) {
    fs.unlinkSync(path.join(dir, f));
  }
  const pkg = rel.replace(/^src\//, "").replaceAll("/", ".");
  const target = path.join(dir, `${className}.java`);
  if (!fs.existsSync(target)) {
    fs.writeFileSync(
      target,
      `package ${pkg};

/**
 * OBJETIVO: ${doc}
 *
${pie}
 */
public class ${className} {
    public static void main(String[] args) {
${main}
    }
}
`,
    );
  }
}

function ensurePairs(relSub, names) {
  const base = path.join(root, relSub);
  const pkg = relSub.replace(/^src\//, "").replaceAll("/", ".");
  const pd = path.join(base, "ejercicios/pendientes");
  const rd = path.join(base, "ejercicios/resueltos");
  fs.mkdirSync(pd, { recursive: true });
  fs.mkdirSync(rd, { recursive: true });
  const count = fs.readdirSync(pd).filter((f) => f.endsWith(".java")).length;
  if (count >= 10) {
    console.log("skip pairs (already >=10)", relSub, count);
    return;
  }
  wipe(pd);
  wipe(rd);
  names.forEach((name, i) => {
    const nn = String(i + 1).padStart(2, "0");
    const P = `E${nn}_${name}_Pendiente`;
    const R = `E${nn}_${name}_Resuelto`;
    fs.writeFileSync(
      path.join(pd, `${P}.java`),
      `package ${pkg}.ejercicios.pendientes;

/**
 * OBJETIVO: ${name}.
 *
${pie}
 */
public class ${P} {
    public static void main(String[] args) {
        // TODO
    }
}
`,
    );
    fs.writeFileSync(
      path.join(rd, `${R}.java`),
      `package ${pkg}.ejercicios.resueltos;

/**
 * OBJETIVO: ${name}.
 *
 * SOLUCIÓN: Comprobación por consola.
 *
${pie}
 */
public class ${R} {
    public static void main(String[] args) {
        System.out.println("${name}");
    }
}
`,
    );
  });
  console.log("pairs", relSub, names.length);
}

const jobs = [
  [
    "u01herencia",
    "U01_Herencia",
    `        System.out.println("extends: reutilizar y especializar");`,
    "Herencia: clase base y subclases.",
    ["ClaseBase", "Subclase", "SuperConstructor", "OverrideToString", "JerarquiaAnimal", "ProtectedVsPrivate", "CastingSeguro", "Instanceof", "FinalClase", "RepasoHerencia"],
  ],
  [
    "u02polimorfismo",
    "U01_Polimorfismo",
    `        System.out.println("Misma referencia, distinto comportamiento");`,
    "Polimorfismo: referencias de tipo base.",
    ["ListaBase", "OverrideMetodo", "ArrayPolimorfico", "ParametroBase", "RetornoBase", "InstanceofPattern", "AbstractVsConcrete", "InterfacesPoli", "DemoFiguras", "RepasoPolimorfismo"],
  ],
  [
    "u03abstraccion",
    "U01_Abstraccion",
    `        System.out.println("abstract class: contrato + codigo compartido");`,
    "Clases abstractas.",
    ["ClaseAbstracta", "MetodoAbstracto", "MetodoConcreto", "NoInstanciar", "CuentaBancaria", "PlantillaMetodo", "VsInterfaz", "HeredarAbstracta", "ForzarImplementacion", "RepasoAbstraccion"],
  ],
  [
    "u04interfaces",
    "U01_Interfaces",
    `        System.out.println("interface: contrato puro (y default methods)");`,
    "Interfaces en Java.",
    ["DefinirInterfaz", "Implementar", "VariasInterfaces", "DefaultMethod", "FuncionalRunnable", "VolableDemo", "ComparableIdea", "SegregarInterfaces", "CastAInterfaz", "RepasoInterfaces"],
  ],
  [
    "u05coleccionesestructuras",
    "U01_ColeccionesEstructuras",
    `        System.out.println("Map/Set/Queue y estructuras propias (grafo, hash)");`,
    "Colecciones y estructuras avanzadas.",
    ["FrecuenciaMap", "SetUnicos", "QueueCola", "StackIdea", "TablaHashIdea", "GrafoIdea", "RecorridoLista", "ComparatorSort", "Iterator", "RepasoEstructuras"],
  ],
  [
    "u06concurrenciamultihilo",
    "U01_Concurrencia",
    `        Thread hilo = new Thread(() -> System.out.println("Hola desde hilo"));
        hilo.start();
        hilo.join();`,
    "Hilos básicos: Thread y Runnable.",
    ["CrearThread", "RunnableLambda", "StartVsRun", "JoinBasico", "SleepIdea", "RaceConditionIdea", "SynchronizedIdea", "ContadorCompartido", "DaemonIdea", "RepasoHilos"],
  ],
  [
    "u07repaso",
    "U01_RepasoUt6",
    `        System.out.println("Repaso UT6: herencia, poli, abstract, interfaces, hilos");`,
    "Repaso UT6 POO avanzada.",
    ["HerenciaRapida", "PoliRapido", "AbstractRapido", "InterfazRapida", "MapFrecuencias", "HiloRapido", "OverrideEqualsIdea", "Casting", "DisenoCapas", "RepasoUt6"],
  ],
];

for (const [sub, cls, main, doc, names] of jobs) {
  const rel = `src/ev3/ut6_pooavanzadaestructuras/${sub}`;
  ensureTeoria(`${rel}/teoria`, cls, main, doc);
  ensurePairs(rel, names);
}
console.log("ut6 batch done");
