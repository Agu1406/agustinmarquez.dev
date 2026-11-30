import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const teoria = path.join(
  __dirname,
  "../src/ev2/ut5_pooexcepcionesio/u01poobasica/teoria",
);
const base = "ev2.ut5_pooexcepcionesio.u01poobasica.teoria";

const FOOTER = ` * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */`;

function extractStaticClasses(raw) {
  const classes = [];
  const re =
    /static class (\w+) \{([\s\S]*?)\n    \}(?=\n\n    public static void main|\n\n    static class|\n\})/g;
  let m;
  while ((m = re.exec(raw))) {
    classes.push({ name: m[1], body: m[2] });
  }
  return classes;
}

function extractMainBody(raw) {
  const m = raw.match(
    /public static void main\(String\[] args\) \{([\s\S]*)\n    \}\n\}?\s*$/,
  );
  return m ? m[1] : "\n        // demo\n";
}

function extractJavaDoc(raw) {
  const m = raw.match(/\/\*\*[\s\S]*?\*\//);
  return m ? m[0] : `/**\n * Demo.\n${FOOTER}`;
}

function unindentClassBody(body) {
  return body
    .split("\n")
    .map((line) => line.replace(/^        /, "    "))
    .join("\n");
}

const nestedUnits = [
  "U03_Encapsulamiento",
  "U04_Estatico",
  "U05_Instancias",
  "U06_Metodos",
  "U07_Objetos",
];

for (const u of nestedUnits) {
  const file = path.join(teoria, `${u}.java`);
  if (!fs.existsSync(file)) {
    console.warn("skip missing", u);
    continue;
  }
  const raw = fs.readFileSync(file, "utf8");
  const jd = extractJavaDoc(raw);
  const classes = extractStaticClasses(raw);
  const mainBody = extractMainBody(raw);
  const dir = path.join(teoria, u);
  fs.mkdirSync(dir, { recursive: true });
  for (const c of classes) {
    const body = unindentClassBody(c.body);
    fs.writeFileSync(
      path.join(dir, `${c.name}.java`),
      `package ${base}.${u};\n\n/**\n * Modelo ${c.name}.\n${FOOTER}\npublic class ${c.name} {${body}\n}\n`,
    );
  }
  fs.writeFileSync(
    path.join(dir, "Main.java"),
    `package ${base}.${u};\n\n${jd}\npublic class Main {\n    public static void main(String[] args) {${mainBody}\n    }\n}\n`,
  );
  fs.unlinkSync(file);
  console.log(u, "->", classes.map((c) => c.name).join(", ") || "(no classes)");
}

// U01 U02 already created as dirs; delete flats if exist
for (const u of ["U01_Clases", "U02_Constructores"]) {
  const flat = path.join(teoria, `${u}.java`);
  if (fs.existsSync(flat)) fs.unlinkSync(flat);
}

// U08 Jugador -> U08_Jugador/Jugador.java
function rewriteModel(oldFile, dirName, className, typeName) {
  const file = path.join(teoria, oldFile);
  if (!fs.existsSync(file)) return;
  let raw = fs.readFileSync(file, "utf8");
  const dir = path.join(teoria, dirName);
  fs.mkdirSync(dir, { recursive: true });
  raw = raw
    .replace(/package [^;]+;/, `package ${base}.${dirName};`)
    .replace(new RegExp(`public class ${typeName}`), `public class ${className}`)
    .replace(new RegExp(`public ${typeName}\\(`, "g"), `public ${className}(`)
    .replace(new RegExp(`\\{@link ${typeName}`, "g"), `{@link ${className}`)
    .replace(new RegExp(`@see ${typeName}`, "g"), `@see ${className}`);
  // fix self refs in javadoc U08 etc
  raw = raw.replace(/U08_Jugador/g, "Jugador").replace(/U09_Partida/g, "Partida").replace(/U10_Inventario/g, "Inventario").replace(/U13_RepasoMoto/g, "Moto");
  fs.writeFileSync(path.join(dir, `${className}.java`), raw);
  fs.unlinkSync(file);
  console.log(oldFile, "->", dirName + "/" + className + ".java");
}

rewriteModel("U08_Jugador.java", "U08_Jugador", "Jugador", "U08_Jugador");
rewriteModel("U09_Partida.java", "U09_Partida", "Partida", "U09_Partida");
rewriteModel("U10_Inventario.java", "U10_Inventario", "Inventario", "U10_Inventario");
rewriteModel("U13_RepasoMoto.java", "U13_RepasoMoto", "Moto", "U13_RepasoMoto");

// U11 Main with imports
{
  const file = path.join(teoria, "U11_EjemploObjetosJuego.java");
  if (fs.existsSync(file)) {
    const dir = path.join(teoria, "U11_EjemploObjetosJuego");
    fs.mkdirSync(dir, { recursive: true });
    const main = `package ${base}.U11_EjemploObjetosJuego;

import ${base}.U08_Jugador.Jugador;
import ${base}.U09_Partida.Partida;
import ${base}.U10_Inventario.Inventario;

/**
 * Varias clases del dominio juego trabajando juntas.
${FOOTER}
public class Main {

    public static void main(String[] args) {
        Jugador jugador1 = new Jugador("Diego", 19);
        Jugador jugador2 = new Jugador("Lucia", 21);
        Partida partida = new Partida("Bosque Sombrio", 10, true);
        Inventario inventario = new Inventario("Pocion", 3, 1.2);

        jugador1.online = true;
        jugador1.saldo = 25.75;

        jugador2.online = false;
        jugador2.saldo = 8.40;

        System.out.println("Jugador 1: " + jugador1.nombre + ", edad " + jugador1.edad
                + ", online=" + jugador1.online + ", saldo=" + jugador1.saldo);
        System.out.println("Jugador 2: " + jugador2.nombre + ", edad " + jugador2.edad
                + ", online=" + jugador2.online + ", saldo=" + jugador2.saldo);
        System.out.println("Partida: " + partida.nombreMapa + ", max " + partida.maxJugadores
                + ", clasificada=" + partida.clasificada);
        System.out.println("Inventario: " + inventario.objeto + " x" + inventario.cantidad
                + ", peso=" + inventario.pesoTotal);
    }
}
`;
    fs.writeFileSync(path.join(dir, "Main.java"), main);
    fs.unlinkSync(file);
    console.log("U11 -> dir");
  }
}

// U12 index
{
  const file = path.join(teoria, "U12_PooBasica.java");
  if (fs.existsSync(file)) {
    let raw = fs.readFileSync(file, "utf8");
    const dir = path.join(teoria, "U12_PooBasica");
    fs.mkdirSync(dir, { recursive: true });
    raw = raw
      .replace(/package [^;]+;/, `package ${base}.U12_PooBasica;`)
      .replace(/public class U12_PooBasica/, "public class Main");
    fs.writeFileSync(path.join(dir, "Main.java"), raw);
    fs.unlinkSync(file);
    console.log("U12 -> dir");
  }
}

// U14 demo -> Main inside U13
{
  const file = path.join(teoria, "U14_RepasoMotoDemo.java");
  if (fs.existsSync(file)) {
    const dir = path.join(teoria, "U13_RepasoMoto");
    fs.mkdirSync(dir, { recursive: true });
    const main = `package ${base}.U13_RepasoMoto;

/**
 * Demo del modelo Moto (repaso encapsulacion).
${FOOTER}
public class Main {

    public static void main(String[] args) {
        Moto moto = new Moto("1234ABC", "Honda", "Ana", 120);
        System.out.println(moto);
        moto.hacerRuido();
    }
}
`;
    // If demo had richer body, try to keep - read and adapt
    let raw = fs.readFileSync(file, "utf8");
    const body = extractMainBody(raw).replace(/U13_RepasoMoto/g, "Moto").replace(/new Moto/g, "new Moto");
    fs.writeFileSync(
      path.join(dir, "Main.java"),
      `package ${base}.U13_RepasoMoto;\n\n/**\n * Demo del modelo Moto.\n${FOOTER}\npublic class Main {\n    public static void main(String[] args) {${body}\n    }\n}\n`,
    );
    fs.unlinkSync(file);
    console.log("U14 merged into U13/Main");
  }
}

console.log("done");
