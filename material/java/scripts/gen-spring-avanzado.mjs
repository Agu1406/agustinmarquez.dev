import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

function wipeJava(dir) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".java"))) {
    fs.unlinkSync(path.join(dir, f));
  }
}

function pair(baseDir, pkg, list) {
  const pd = path.join(baseDir, "ejercicios/pendientes");
  const rd = path.join(baseDir, "ejercicios/resueltos");
  fs.mkdirSync(pd, { recursive: true });
  fs.mkdirSync(rd, { recursive: true });
  wipeJava(pd);
  wipeJava(rd);
  list.forEach((name, i) => {
    const nn = String(i + 1).padStart(2, "0");
    const P = `E${nn}_${name}_Pendiente`;
    const R = `E${nn}_${name}_Resuelto`;
    fs.writeFileSync(
      path.join(pd, `${P}.java`),
      `package ${pkg}.ejercicios.pendientes;

/**
 * OBJETIVO: Practica ${name}.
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
 * OBJETIVO: Practica ${name}.
 *
 * SOLUCIÓN: Imprime la etiqueta del ejercicio como comprobación mínima.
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
  console.log("OK", pkg, list.length);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Spring
for (const intro of [
  "src/ev3/ut8_frameworksspring/u01spring/teoria/U01_SpringIntro.java",
  "src/ev3/ut8_frameworksspring/u02repaso/teoria/U01_RepasoUt8Intro.java",
]) {
  const p = path.join(root, intro);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

pair(path.join(root, "src/ev3/ut8_frameworksspring/u01spring"), "ev3.ut8_frameworksspring.u01spring", [
  "DefinirIoC",
  "InyeccionConstructor",
  "BeanSingleton",
  "BeanNoRegistrado",
  "ServicioSaludo",
  "RepositorioYServicio",
  "MapaComoContenedor",
  "VentajasDI",
  "SinNewEnCliente",
  "RepasoSpring",
]);

pair(path.join(root, "src/ev3/ut8_frameworksspring/u02repaso"), "ev3.ut8_frameworksspring.u02repaso", [
  "ChecklistIoC",
  "DiVsNew",
  "CapaServicio",
  "CapaRepositorio",
  "CicloVidaBean",
  "ConfigPorMapa",
  "ErrorBeanFaltante",
  "VentajasTesting",
  "CompararConSpring",
  "RepasoUt8",
]);

// Avanzado datos UT4
const advTeoria = path.join(root, "src/ev2/ut4_colecciones/u03avanzadodatos/teoria");
fs.mkdirSync(advTeoria, { recursive: true });
const oldIntro = path.join(advTeoria, "U01_GenericosRegexIntro.java");
if (fs.existsSync(oldIntro)) fs.unlinkSync(oldIntro);

fs.writeFileSync(
  path.join(advTeoria, "U01_Genericos.java"),
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Genéricos básicos — {@code List<T>} evita casts y errores en tiempo de ejecución.
 *
${pie}
 */
public class U01_Genericos {
    public static void main(String[] args) {
        List<String> nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        for (String nombre : nombres) {
            System.out.println(nombre.toUpperCase());
        }
        Caja<Integer> cajaEntero = new Caja<>(42);
        System.out.println(cajaEntero.obtener());
    }

    static class Caja<T> {
        private final T valor;
        Caja(T valor) { this.valor = valor; }
        T obtener() { return valor; }
    }
}
`,
);

fs.writeFileSync(
  path.join(advTeoria, "U02_Regex.java"),
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * OBJETIVO: {@code Pattern} y {@code Matcher} para validar y extraer texto.
 *
${pie}
 */
public class U02_Regex {
    public static void main(String[] args) {
        Pattern patronEmail = Pattern.compile("^[\\\\w.-]+@[\\\\w.-]+\\\\.\\\\w{2,}$");
        String[] pruebas = { "ana@demo.es", "mal@", "luis.perez@centro.edu" };
        for (String texto : pruebas) {
            Matcher coincidencia = patronEmail.matcher(texto);
            System.out.println(texto + " -> " + coincidencia.matches());
        }
    }
}
`,
);

fs.writeFileSync(
  path.join(advTeoria, "U03_Repaso.java"),
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * OBJETIVO: Repaso genéricos + regex: mapa tipado y validación de DNI simplificado.
 *
${pie}
 */
public class U03_Repaso {
    public static void main(String[] args) {
        Map<String, Integer> edades = new HashMap<>();
        edades.put("Ana", 20);
        Pattern dni = Pattern.compile("\\\\d{8}[A-Z]");
        System.out.println(dni.matcher("12345678Z").matches());
        System.out.println(edades);
    }
}
`,
);

pair(path.join(root, "src/ev2/ut4_colecciones/u03avanzadodatos"), "ev2.ut4_colecciones.u03avanzadodatos", [
  "CajaGenerica",
  "ListaTipada",
  "MapaTipado",
  "MetodoGenerico",
  "PatronEmail",
  "PatronTelefono",
  "MatcherFind",
  "ReplaceAllRegex",
  "SplitRegex",
  "RepasoGenericosRegex",
]);
