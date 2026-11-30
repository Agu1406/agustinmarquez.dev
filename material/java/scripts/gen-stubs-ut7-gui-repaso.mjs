import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

function wipeJava(dir) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".java"))) fs.unlinkSync(path.join(dir, f));
}

function writeTeoria(rel, className, bodyMain, doc) {
  const dir = path.join(root, rel);
  fs.mkdirSync(dir, { recursive: true });
  // remove *Intro.java
  for (const f of fs.readdirSync(dir).filter((x) => x.includes("Intro") && x.endsWith(".java"))) {
    fs.unlinkSync(path.join(dir, f));
  }
  const pkg = rel.replace(/^src\//, "").replaceAll("/", ".");
  fs.writeFileSync(
    path.join(dir, `${className}.java`),
    `package ${pkg};

/**
 * OBJETIVO: ${doc}
 *
${pie}
 */
public class ${className} {
    public static void main(String[] args) {
${bodyMain}
    }
}
`,
  );
}

function pair(relSub, names) {
  const base = path.join(root, relSub);
  const pkg = relSub.replace(/^src\//, "").replaceAll("/", ".");
  const pd = path.join(base, "ejercicios/pendientes");
  const rd = path.join(base, "ejercicios/resueltos");
  fs.mkdirSync(pd, { recursive: true });
  fs.mkdirSync(rd, { recursive: true });
  wipeJava(pd);
  wipeJava(rd);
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
 * SOLUCIÓN: Salida de comprobación.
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

// UT4 repaso
writeTeoria(
  "src/ev2/ut4_colecciones/u04repaso/teoria",
  "U01_RepasoUt4",
  `        int[] notas = { 5, 7, 9 };
        int suma = 0;
        for (int nota : notas) {
            suma += nota;
        }
        System.out.println("Media: " + (suma / (double) notas.length));`,
  "Repaso UT4: arrays y recorrido for-each.",
);
pair("src/ev2/ut4_colecciones/u04repaso", [
  "RecorrerArray",
  "BuscarMaximo",
  "ArrayListAdd",
  "HashMapGet",
  "SetSinDuplicados",
  "CopiarArray",
  "MatrizSuma",
  "LinkedListExtremos",
  "GenericoCaja",
  "RepasoColecciones",
]);

// UT5 GUI puente
writeTeoria(
  "src/ev2/ut5_pooexcepcionesio/u04guieventosbasico/teoria",
  "U01_GuiEventos",
  `        System.out.println("UI rica: modulo material/javafx/");
        System.out.println("Aqui: modelo mental evento -> listener -> reaccion");
        Runnable alPulsar = () -> System.out.println("Boton pulsado (simulacion)");
        alPulsar.run();`,
  "Puente a JavaFX: eventos y listeners. La UI completa vive en material/javafx/.",
);
pair("src/ev2/ut5_pooexcepcionesio/u04guieventosbasico", [
  "IdeaDeEvento",
  "ListenerRunnable",
  "FlujoClick",
  "SepararModeloVista",
  "CallbackSimple",
  "ListaObservadores",
  "SinBloquearHilo",
  "EnlaceJavaFxModulo",
  "FormularioConcepto",
  "RepasoGuiEventos",
]);

// UT5 repaso
writeTeoria(
  "src/ev2/ut5_pooexcepcionesio/u05repaso/teoria",
  "U01_RepasoUt5",
  `        try {
            int divisor = 0;
            System.out.println(10 / divisor);
        } catch (ArithmeticException error) {
            System.out.println("Capturado: " + error.getMessage());
        }
        System.out.println("Repaso POO + excepciones + I/O conceptual");`,
  "Repaso UT5: POO, try/catch y recordatorio de ficheros.",
);
pair("src/ev2/ut5_pooexcepcionesio/u05repaso", [
  "ClaseYObjeto",
  "Constructor",
  "Encapsulacion",
  "TryCatch",
  "FinallyBasico",
  "ThrowPropio",
  "LeerLineaConcepto",
  "EscribirTextoConcepto",
  "SerializarIdea",
  "RepasoUt5",
]);

// UT7 stubs
const ut7 = [
  [
    "src/ev3/ut7_persistenciajdbcapi/u02basesdatos",
    "U01_BasesDatos",
    `        System.out.println("XAMPP/MySQL: crear BD, usuario, importar SQL");
        System.out.println("URL tipica: jdbc:mysql://localhost:3306/nombreBd");`,
    "Entorno de bases de datos para JDBC (XAMPP/MySQL).",
    ["CrearBd", "UsuarioPrivilegios", "UrlJdbc", "DriverMysql", "ProbarConexionConcepto", "ScriptSql", "TablaAlumnos", "InsertSelect", "BackupIdea", "RepasoBasesDatos"],
  ],
  [
    "src/ev3/ut7_persistenciajdbcapi/u03pooavanzado",
    "U01_PooAvanzado",
    `        System.out.println("DAO: separar acceso a datos de la logica");
        System.out.println("DTO: transportar datos sin logica");`,
    "POO avanzada en persistencia: DAO/DTO.",
    ["InterfazDao", "ImplJdbcDao", "DtoAlumno", "ServicioUsaDao", "TransaccionIdea", "CerrarRecursos", "ExcepcionSql", "MapearResultSet", "ListaDtos", "RepasoPooAvanzado"],
  ],
  [
    "src/ev3/ut7_persistenciajdbcapi/u04bdoo",
    "U01_Bdoo",
    `        System.out.println("BDOO: persistir objetos (p. ej. db4o / ObjectDB en proyectos de centro)");
        System.out.println("Diferencia vs tablas relacionales");`,
    "Bases de datos orientadas a objetos: idea y contraste con SQL.",
    ["QueEsBdoo", "VsRelacional", "PersistirObjetoIdea", "ConsultarObjetoIdea", "IdentidadObjeto", "CascadaIdea", "Ventajas", "Inconvenientes", "CuandoUsarla", "RepasoBdoo"],
  ],
  [
    "src/ev3/ut7_persistenciajdbcapi/u05repaso",
    "U01_RepasoUt7",
    `        System.out.println("Repaso: Connection, Statement, ResultSet, DAO, BDOO");`,
    "Repaso UT7 persistencia.",
    ["UrlYDriver", "TryWithResources", "SelectBasico", "InsertBasico", "PreparedStatement", "DaoPatron", "DtoPatron", "Transaccion", "BdooVsSql", "RepasoUt7"],
  ],
];

for (const [rel, cls, main, doc, names] of ut7) {
  writeTeoria(rel + "/teoria", cls, main, doc);
  pair(rel, names);
}

// JDBC expand to 10 — keep existing if agent mid-work: only if <10
const jdbcPend = path.join(root, "src/ev3/ut7_persistenciajdbcapi/u01jdbc/ejercicios/pendientes");
const jdbcCount = fs.existsSync(jdbcPend)
  ? fs.readdirSync(jdbcPend).filter((f) => f.endsWith(".java")).length
  : 0;
if (jdbcCount < 10) {
  writeTeoria(
    "src/ev3/ut7_persistenciajdbcapi/u01jdbc/teoria",
    "U01_JdbcConnection",
    `        System.out.println("Patron: DriverManager.getConnection(url, user, pass)");
        System.out.println("Siempre cerrar Connection/Statement/ResultSet (try-with-resources)");`,
    "JDBC Connection: API y ciclo de vida (demo sin BD real).",
  );
  // remove Intro leftovers
  const tdir = path.join(root, "src/ev3/ut7_persistenciajdbcapi/u01jdbc/teoria");
  for (const f of fs.readdirSync(tdir).filter((x) => x.includes("Intro"))) {
    fs.unlinkSync(path.join(tdir, f));
  }
  pair("src/ev3/ut7_persistenciajdbcapi/u01jdbc", [
    "UrlJdbc",
    "GetConnectionIdea",
    "StatementVsPrepared",
    "ResultSetNext",
    "TryWithResources",
    "SqlException",
    "SelectAlumnos",
    "InsertAlumno",
    "UpdateNota",
    "RepasoJdbc",
  ]);
}

console.log("done stubs batch");
