import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(
  __dirname,
  "../src/ev2/ut5_pooexcepcionesio/u02excepciones/teoria",
);
const file = path.join(dir, "U06_Repaso.java");
let raw = fs.readFileSync(file, "utf8");
const outDir = path.join(dir, "U06_Repaso");
fs.mkdirSync(outDir, { recursive: true });
const pkg = "ev2.ut5_pooexcepcionesio.u02excepciones.teoria.U06_Repaso";
const footer = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */`;

fs.writeFileSync(
  path.join(outDir, "EdadInvalidaException.java"),
  `package ${pkg};

/**
 * Excepcion propia comprobada.
${footer}
public class EdadInvalidaException extends Exception {

    public EdadInvalidaException(String mensaje) {
        super(mensaje);
    }
}
`,
);

fs.writeFileSync(
  path.join(outDir, "Cuenta.java"),
  `package ${pkg};

/**
 * Cuenta minima con saldo encapsulado.
${footer}
public class Cuenta {
    private double saldo;

    Cuenta(double saldoInicial) {
        this.saldo = saldoInicial;
    }

    public double getSaldo() {
        return saldo;
    }

    public void retirar(double importe) {
        if (importe <= 0) {
            throw new IllegalArgumentException("El importe debe ser positivo.");
        }
        if (importe > saldo) {
            throw new IllegalArgumentException("Saldo insuficiente.");
        }
        saldo -= importe;
    }
}
`,
);

raw = raw.replace(/\n    \/\*\* Excepcion propia[\s\S]*\n    \}\n\}/, "\n}");
raw = raw.replace(/package [^;]+;/, `package ${pkg};`);
raw = raw.replace(/public class U06_Repaso/, "public class Main");
fs.writeFileSync(path.join(outDir, "Main.java"), raw);
fs.unlinkSync(file);
// remove stale empty Main from earlier broken convert
console.log(fs.readdirSync(outDir));
