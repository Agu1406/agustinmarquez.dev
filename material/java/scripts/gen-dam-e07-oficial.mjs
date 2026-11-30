/**
 * Alinea E07 Modelo B oficial Apuntes DAM (luz, pasos, fracciones, día).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "../src/ev1/EX1/E07_ExamenRA2");

function jd(t) {
  return `/**
 * ${t}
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
  fs.writeFileSync(full, content.replace(/\r\n/g, "\n"), "utf8");
}

write(
  "enunciado.md",
  `# E07 — Examen práctico 1.ª evaluación (Modelo B) — Apuntes DAM

Fuente autorizada: apuntesdam.com. Ver \`../FUENTES.md\`.

## E01_FacturaLuz (2)
Tramos: 0–100 @ 0,12; 101–300 @ 0,15; resto @ 0,20. Potencia 1,20 €/kW. IVA 21 %.
Salida: Energía / Potencia / IVA / Total (Locale.US, €).

## E02_ContadorPasos (2,5)
7 enteros. Media (1 decimal), Días activos (>10000), Mejor día, Racha más larga.

## E03_SimplificarFracciones (2,5)
mcd / mcm. MCD, MCM, fracción simplificada o entero.

## E04_DiaDelAno (3)
esBisiesto, diasDelMes. Día del año / Días hasta fin de año o Fecha no válida.
`,
);

const p = (e) => `ev1.EX1.E07_ExamenRA2.${e}`;

write(
  "E01_FacturaLuz/Main.java",
  `package ${p("E01_FacturaLuz")};
import java.util.Locale;
import java.util.Scanner;
${jd("Factura luz — pendiente.")}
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
  "E01_FacturaLuz/Done.java",
  `package ${p("E01_FacturaLuz")};
import java.util.Locale;
import java.util.Scanner;
${jd("Factura luz — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int kwh = teclado.nextInt();
        int kw = teclado.nextInt();
        double energia = 0;
        double potencia;
        double iva;
        double total;
        int resto;

        if (kwh < 0 || kw <= 0) {
            System.out.println("Datos no válidos");
            return;
        }

        if (kwh <= 100) {
            energia = kwh * 0.12;
        } else if (kwh <= 300) {
            energia = 100 * 0.12 + (kwh - 100) * 0.15;
        } else {
            energia = 100 * 0.12 + 200 * 0.15 + (kwh - 300) * 0.20;
        }
        potencia = kw * 1.20;
        iva = (energia + potencia) * 0.21;
        total = energia + potencia + iva;

        System.out.printf(Locale.US, "Energía: %.2f €%n", energia);
        System.out.printf(Locale.US, "Potencia: %.2f €%n", potencia);
        System.out.printf(Locale.US, "IVA: %.2f €%n", iva);
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
    }
}
`,
);

write(
  "E02_ContadorPasos/Main.java",
  `package ${p("E02_ContadorPasos")};
import java.util.Locale;
import java.util.Scanner;
${jd("Pasos — pendiente.")}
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
  "E02_ContadorPasos/Done.java",
  `package ${p("E02_ContadorPasos")};
import java.util.Locale;
import java.util.Scanner;
${jd("Pasos — resuelto (sin arrays: 7 lecturas).")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int dia = 1;
        int suma = 0;
        int activos = 0;
        int mejorDia = 1;
        int maxPasos = Integer.MIN_VALUE;
        int racha = 0;
        int mejorRacha = 0;
        int pasosHoy;

        while (dia <= 7) {
            pasosHoy = teclado.nextInt();
            suma += pasosHoy;
            if (pasosHoy > 10000) {
                activos++;
                racha++;
                if (racha > mejorRacha) {
                    mejorRacha = racha;
                }
            } else {
                racha = 0;
            }
            if (pasosHoy > maxPasos) {
                maxPasos = pasosHoy;
                mejorDia = dia;
            }
            dia++;
        }

        System.out.printf(Locale.US, "Media: %.1f pasos%n", suma / 7.0);
        System.out.println("Días activos: " + activos);
        System.out.println("Mejor día: " + mejorDia + " (" + maxPasos + " pasos)");
        System.out.println("Racha más larga: " + mejorRacha);
    }
}
`,
);

write(
  "E03_SimplificarFracciones/Main.java",
  `package ${p("E03_SimplificarFracciones")};
import java.util.Scanner;
${jd("Fracciones — pendiente.")}
public class Main {
    static int mcd(int a, int b) { return 1; }
    static int mcm(int a, int b) { return a * b; }
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        // TODO
    }
}
`,
);

write(
  "E03_SimplificarFracciones/Done.java",
  `package ${p("E03_SimplificarFracciones")};
import java.util.Scanner;
${jd("Fracciones — resuelto.")}
public class Done {
    static int mcd(int a, int b) {
        int x = a;
        int y = b;
        int resto;
        while (y != 0) {
            resto = x % y;
            x = y;
            y = resto;
        }
        return x;
    }

    static int mcm(int a, int b) {
        return a * b / mcd(a, b);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numerador = teclado.nextInt();
        int denominador = teclado.nextInt();
        int divisor;
        int numSimp;
        int denSimp;

        if (denominador == 0) {
            System.out.println("El denominador no puede ser 0");
            return;
        }

        divisor = mcd(numerador, denominador);
        numSimp = numerador / divisor;
        denSimp = denominador / divisor;
        System.out.println("MCD: " + divisor);
        System.out.println("MCM: " + mcm(numerador, denominador));
        if (denSimp == 1) {
            System.out.println(numerador + "/" + denominador + " = " + numSimp);
        } else {
            System.out.println(numerador + "/" + denominador + " = " + numSimp + "/" + denSimp);
        }
    }
}
`,
);

write(
  "E04_DiaDelAno/Main.java",
  `package ${p("E04_DiaDelAno")};
import java.util.Scanner;
${jd("Día del año — pendiente.")}
public class Main {
    static boolean esBisiesto(int anio) { return false; }
    static int diasDelMes(int mes, int anio) { return 30; }
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        // TODO
    }
}
`,
);

write(
  "E04_DiaDelAno/Done.java",
  `package ${p("E04_DiaDelAno")};
import java.util.Scanner;
${jd("Día del año — resuelto.")}
public class Done {
    static boolean esBisiesto(int anio) {
        return (anio % 4 == 0 && anio % 100 != 0) || (anio % 400 == 0);
    }

    static int diasDelMes(int mes, int anio) {
        if (mes == 1 || mes == 3 || mes == 5 || mes == 7 || mes == 8 || mes == 10 || mes == 12) {
            return 31;
        }
        if (mes == 4 || mes == 6 || mes == 9 || mes == 11) {
            return 30;
        }
        if (mes == 2) {
            if (esBisiesto(anio)) {
                return 29;
            }
            return 28;
        }
        return 0;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int dia = teclado.nextInt();
        int mes = teclado.nextInt();
        int anio = teclado.nextInt();
        int diaDelAno = 0;
        int mesActual = 1;
        int totalAnio;

        if (mes < 1 || mes > 12 || dia < 1 || dia > diasDelMes(mes, anio)) {
            System.out.println("Fecha no válida");
            return;
        }

        while (mesActual < mes) {
            diaDelAno += diasDelMes(mesActual, anio);
            mesActual++;
        }
        diaDelAno += dia;
        totalAnio = esBisiesto(anio) ? 366 : 365;
        System.out.println("Día del año: " + diaDelAno);
        System.out.println("Días hasta fin de año: " + (totalAnio - diaDelAno));
    }
}
`,
);

console.log("E07 alineado");
