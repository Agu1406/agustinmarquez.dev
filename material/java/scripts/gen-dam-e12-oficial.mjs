/**
 * Genera E12 Modelo A oficial Apuntes DAM (IMC, ticket, capicúa, expendedora).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "../src/ev1/EX1/E12_ExamenRA2");
const enc = { encoding: "utf8" };

function jd(extra = "") {
  return `/**
 * ${extra}
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */`;
}

function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\r\n/g, "\n"), enc);
}

// wipe old exercise dirs
if (fs.existsSync(root)) {
  for (const name of fs.readdirSync(root)) {
    const p = path.join(root, name);
    if (fs.statSync(p).isDirectory()) {
      fs.rmSync(p, { recursive: true, force: true });
    }
  }
}

write(
  "enunciado.md",
  `# E12 — Examen práctico 1.ª evaluación (Modelo A) — Apuntes DAM

Fuente autorizada: [apuntesdam.com](https://apuntesdam.com/subject/programacion/examen-practico). Ver \`../FUENTES.md\`.

Duración: 2 h · 4 ejercicios · 10 puntos.
Solo variables, operadores, E/S, condicionales, bucles y métodos (sin arrays ni métodos de String).

## E01_IndiceMasaCorporal (2 puntos)

Lee peso y altura (\`double\`, \`Locale.US\`). Si alguno es 0 o negativo: \`Datos no válidos\`.
Si no: \`IMC: 22.9\` (un decimal) y \`Categoría: Normal\` (Bajo peso / Normal / Sobrepeso / Obesidad).

## E02_TicketCompra (2,5 puntos)

Lee \`n\` y \`n\` líneas unidades (int) + precio (\`double\`). Si \`n\` es 0: \`Sin artículos\`.
Si no: \`Artículos:\`, \`Total:\`, \`Línea más cara:\`, si total > 50 \`Descuento:\` 10 %, \`A pagar:\` (dos decimales y €).

## E03_NumerosCapicua (2,5 puntos)

Métodos \`invertir\` y \`esCapicua\`. Intervalo [a,b]; si a negativo o a>b: \`Intervalo no válido\`.
Lista de capicúas o \`Ninguno\`, luego \`Total:\`.

## E04_MaquinaExpendedora (3 puntos)

Precio en céntimos; monedas 200/100/50/20/10/5; 0 cancela. \`desglosar(cambio)\`.
`,
);

const pkg = (e) => `ev1.EX1.E12_ExamenRA2.${e}`;

write(
  "E01_IndiceMasaCorporal/Main.java",
  `package ${pkg("E01_IndiceMasaCorporal")};

import java.util.Locale;
import java.util.Scanner;

${jd("IMC — pendiente.")}
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        // TODO
    }
}
`,
);

write(
  "E01_IndiceMasaCorporal/Done.java",
  `package ${pkg("E01_IndiceMasaCorporal")};

import java.util.Locale;
import java.util.Scanner;

${jd("IMC — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        double peso = teclado.nextDouble();
        double altura = teclado.nextDouble();
        double imc;
        String categoria;

        if (peso <= 0 || altura <= 0) {
            System.out.println("Datos no válidos");
            return;
        }

        imc = peso / (altura * altura);
        if (imc < 18.5) {
            categoria = "Bajo peso";
        } else if (imc < 25) {
            categoria = "Normal";
        } else if (imc < 30) {
            categoria = "Sobrepeso";
        } else {
            categoria = "Obesidad";
        }

        System.out.printf(Locale.US, "IMC: %.1f%n", imc);
        System.out.println("Categoría: " + categoria);
    }
}
`,
);

write(
  "E02_TicketCompra/Main.java",
  `package ${pkg("E02_TicketCompra")};

import java.util.Locale;
import java.util.Scanner;

${jd("Ticket — pendiente.")}
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        // TODO
    }
}
`,
);

write(
  "E02_TicketCompra/Done.java",
  `package ${pkg("E02_TicketCompra")};

import java.util.Locale;
import java.util.Scanner;

${jd("Ticket — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int lineas = teclado.nextInt();
        int articulos = 0;
        double total = 0;
        double maxLinea = -1;
        int lineaMasCara = 1;
        int numeroLinea = 1;
        int unidades;
        double precio;
        double importeLinea;
        double descuento;
        double aPagar;

        if (lineas == 0) {
            System.out.println("Sin artículos");
            return;
        }

        while (numeroLinea <= lineas) {
            unidades = teclado.nextInt();
            precio = teclado.nextDouble();
            importeLinea = unidades * precio;
            articulos += unidades;
            total += importeLinea;
            if (importeLinea > maxLinea) {
                maxLinea = importeLinea;
                lineaMasCara = numeroLinea;
            }
            numeroLinea++;
        }

        System.out.println("Artículos: " + articulos);
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Línea más cara: " + lineaMasCara);
        descuento = 0;
        if (total > 50) {
            descuento = total * 0.10;
            System.out.printf(Locale.US, "Descuento: %.2f €%n", descuento);
        }
        aPagar = total - descuento;
        System.out.printf(Locale.US, "A pagar: %.2f €%n", aPagar);
    }
}
`,
);

write(
  "E03_NumerosCapicua/Main.java",
  `package ${pkg("E03_NumerosCapicua")};

import java.util.Scanner;

${jd("Capicúa — pendiente.")}
public class Main {
    static int invertir(int numero) {
        return 0;
    }

    static boolean esCapicua(int numero) {
        return false;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        // TODO
    }
}
`,
);

write(
  "E03_NumerosCapicua/Done.java",
  `package ${pkg("E03_NumerosCapicua")};

import java.util.Scanner;

${jd("Capicúa — resuelto.")}
public class Done {
    static int invertir(int numero) {
        int invertido = 0;
        int resto;
        int trabajo = numero;
        while (trabajo > 0) {
            resto = trabajo % 10;
            invertido = invertido * 10 + resto;
            trabajo = trabajo / 10;
        }
        return invertido;
    }

    static boolean esCapicua(int numero) {
        return numero == invertir(numero);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int inicio = teclado.nextInt();
        int fin = teclado.nextInt();
        int actual;
        int total = 0;
        boolean primero = true;
        StringBuilder linea = new StringBuilder();

        if (inicio < 0 || inicio > fin) {
            System.out.println("Intervalo no válido");
            return;
        }

        actual = inicio;
        while (actual <= fin) {
            if (esCapicua(actual)) {
                if (!primero) {
                    linea.append(' ');
                }
                linea.append(actual);
                primero = false;
                total++;
            }
            actual++;
        }

        if (total == 0) {
            System.out.println("Ninguno");
        } else {
            System.out.println(linea.toString());
        }
        System.out.println("Total: " + total);
    }
}
`,
);

write(
  "E04_MaquinaExpendedora/Main.java",
  `package ${pkg("E04_MaquinaExpendedora")};

import java.util.Scanner;

${jd("Expendedora — pendiente.")}
public class Main {
    static void desglosar(int cambio) {
        // TODO
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        // TODO
    }
}
`,
);

write(
  "E04_MaquinaExpendedora/Done.java",
  `package ${pkg("E04_MaquinaExpendedora")};

import java.util.Scanner;

${jd("Expendedora — resuelto.")}
public class Done {
    static boolean monedaValida(int valor) {
        return valor == 200 || valor == 100 || valor == 50 || valor == 20 || valor == 10 || valor == 5;
    }

    static void desglosar(int cambio) {
        int[] valores = {100, 50, 20, 10, 5};
        int resto = cambio;
        int indice = 0;
        int cantidad;
        while (indice < valores.length) {
            cantidad = resto / valores[indice];
            if (cantidad > 0) {
                System.out.println(cantidad + " x " + valores[indice]);
                resto = resto % valores[indice];
            }
            indice++;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int precio = teclado.nextInt();
        int echado = 0;
        int moneda;
        int cambio;

        while (echado < precio) {
            moneda = teclado.nextInt();
            if (moneda == 0) {
                System.out.println("Operación cancelada. Devolución: " + echado + " céntimos");
                return;
            }
            if (!monedaValida(moneda)) {
                System.out.println("Moneda no válida: " + moneda);
            } else {
                echado += moneda;
            }
        }

        cambio = echado - precio;
        System.out.println("Producto entregado");
        System.out.println("Cambio: " + cambio + " céntimos");
        desglosar(cambio);
    }
}
`,
);

console.log("E12 oficial generado en", root);
