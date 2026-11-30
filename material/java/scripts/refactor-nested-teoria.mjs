import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, "../src");

const FOOTER = ` * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */`;

function convert(teoriaRel, fileBase) {
  const teoria = path.join(SRC, teoriaRel);
  const file = path.join(teoria, `${fileBase}.java`);
  if (!fs.existsSync(file)) {
    console.log("miss", file);
    return;
  }
  const raw = fs.readFileSync(file, "utf8");
  const basePkg = (raw.match(/package\s+([^;]+);/) || [])[1];
  const pkg = `${basePkg}.${fileBase}`;
  const jd = (raw.match(/\/\*\*[\s\S]*?\*\//) || [`/**\n * Demo.\n${FOOTER}`])[0];
  const classes = [];
  const re =
    /static class (\w+)(?:\s+extends\s+(\w+))?\s*\{([\s\S]*?)\n    \}(?=\n\n    (?:public static void main|static class)|\n\})/g;
  let m;
  while ((m = re.exec(raw))) {
    classes.push({ name: m[1], ext: m[2], body: m[3] });
  }
  const mainM = raw.match(
    /public static void main\(String\[] args\) \{([\s\S]*)\n    \}\n\}/,
  );
  const dir = path.join(teoria, fileBase);
  fs.mkdirSync(dir, { recursive: true });
  for (const c of classes) {
    const body = c.body
      .split("\n")
      .map((l) => l.replace(/^        /, "    "))
      .join("\n");
    let headerExt = c.ext ? ` extends ${c.ext}` : "";
    if (!c.ext && c.name.endsWith("Exception")) {
      headerExt = " extends Exception";
    }
    fs.writeFileSync(
      path.join(dir, `${c.name}.java`),
      `package ${pkg};\n\n/**\n * ${c.name}.\n${FOOTER}\npublic class ${c.name}${headerExt} {${body}\n}\n`,
    );
  }
  fs.writeFileSync(
    path.join(dir, "Main.java"),
    `package ${pkg};\n\n${jd}\npublic class Main {\n    public static void main(String[] args) {${mainM ? mainM[1] : ""}\n    }\n}\n`,
  );
  fs.unlinkSync(file);
  console.log(fileBase, classes.map((c) => c.name).join(",") || "(none)");
}

convert(
  "ev2/ut5_pooexcepcionesio/u02excepciones/teoria",
  "U04_ThrowThrowsYExcepcionesPropias",
);
convert(
  "ev2/ut5_pooexcepcionesio/u02excepciones/teoria",
  "U05_ExcepcionesYPooDemo",
);
convert("ev2/ut5_pooexcepcionesio/u02excepciones/teoria", "U06_Repaso");
convert(
  "ev3/ut6_pooavanzadaestructuras/u01herencia/teoria",
  "U01_Herencia",
);
