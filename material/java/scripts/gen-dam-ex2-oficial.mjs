/**
 * Alinea E08 (Modelo B EV2) y E09 (Modelo A EV2) a enunciados oficiales Apuntes DAM.
 * Genera Done funcionales + Main esqueleto + enunciado.md resumido oficial.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, "../src/ev2/EX2");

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

function wipeDirs(dir) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) fs.rmSync(p, { recursive: true, force: true });
  }
}

function w(base, rel, content) {
  const full = path.join(base, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.replace(/\r\n/g, "\n"), "utf8");
}

// ——— E09 Modelo A ———
{
  const root = path.join(SRC, "E09_ExamenRA246");
  wipeDirs(root);
  w(
    root,
    "enunciado.md",
    `# E09 — 2.ª evaluación Modelo A (Apuntes DAM)

Notas del grupo · Contraseña segura · Cuenta del banco · Nóminas. Ver \`../FUENTES.md\`.
`,
  );
  const pkg = (e) => `ev2.EX2.E09_ExamenRA246.${e}`;

  w(
    root,
    "E01_NotasGrupo/Main.java",
    `package ${pkg("E01_NotasGrupo")};\nimport java.util.*;\n${jd("Notas — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        teclado.useLocale(Locale.US);\n        // TODO\n    }\n}\n`,
  );
  w(
    root,
    "E01_NotasGrupo/Done.java",
    `package ${pkg("E01_NotasGrupo")};
import java.util.Arrays;
import java.util.Locale;
import java.util.Scanner;
${jd("Notas — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        int indice;
        int suma = 0;
        int maxima;
        int minima;
        double media;
        int porEncima = 0;
        int[] notas;

        if (cantidad == 0) {
            System.out.println("Sin notas");
            return;
        }

        notas = new int[cantidad];
        indice = 0;
        while (indice < cantidad) {
            notas[indice] = teclado.nextInt();
            suma += notas[indice];
            indice++;
        }
        media = suma / (double) cantidad;
        maxima = notas[0];
        minima = notas[0];
        indice = 0;
        while (indice < cantidad) {
            if (notas[indice] > maxima) {
                maxima = notas[indice];
            }
            if (notas[indice] < minima) {
                minima = notas[indice];
            }
            if (notas[indice] > media) {
                porEncima++;
            }
            indice++;
        }
        Arrays.sort(notas);
        System.out.printf(Locale.US, "Media: %.1f%n", media);
        System.out.println("Máxima: " + maxima);
        System.out.println("Mínima: " + minima);
        System.out.println("Por encima de la media: " + porEncima);
        System.out.print("Ordenadas:");
        indice = 0;
        while (indice < cantidad) {
            System.out.print(" " + notas[indice]);
            indice++;
        }
        System.out.println();
    }
}
`,
  );

  w(
    root,
    "E02_ContrasenaSegura/Main.java",
    `package ${pkg("E02_ContrasenaSegura")};\nimport java.util.Scanner;\n${jd("Contraseña — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // TODO\n    }\n}\n`,
  );
  w(
    root,
    "E02_ContrasenaSegura/Done.java",
    `package ${pkg("E02_ContrasenaSegura")};
import java.util.Scanner;
${jd("Contraseña — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String clave = teclado.nextLine();
        boolean corta = clave.length() < 8;
        boolean faltaMay = true;
        boolean faltaMin = true;
        boolean faltaNum = true;
        boolean tieneEspacio = false;
        int posicion = 0;
        char letra;

        while (posicion < clave.length()) {
            letra = clave.charAt(posicion);
            if (Character.isUpperCase(letra)) {
                faltaMay = false;
            }
            if (Character.isLowerCase(letra)) {
                faltaMin = false;
            }
            if (Character.isDigit(letra)) {
                faltaNum = false;
            }
            if (letra == ' ') {
                tieneEspacio = true;
            }
            posicion++;
        }

        if (!corta && !faltaMay && !faltaMin && !faltaNum && !tieneEspacio) {
            System.out.println("Contraseña segura");
            return;
        }
        System.out.println("Contraseña débil:");
        if (corta) {
            System.out.println("- Tiene menos de 8 caracteres");
        }
        if (faltaMay) {
            System.out.println("- Le falta una mayúscula");
        }
        if (faltaMin) {
            System.out.println("- Le falta una minúscula");
        }
        if (faltaNum) {
            System.out.println("- Le falta un número");
        }
        if (tieneEspacio) {
            System.out.println("- Tiene espacios");
        }
    }
}
`,
  );

  w(
    root,
    "E03_CuentaBanco/Cuenta.java",
    `package ${pkg("E03_CuentaBanco")};
${jd("Cuenta bancaria.")}
public class Cuenta {
    private String titular;
    private double saldo;

    public Cuenta(String titular) {
        this.titular = titular;
        this.saldo = 0;
    }

    public void ingresar(double cantidad) {
        saldo += cantidad;
    }

    public boolean retirar(double cantidad) {
        if (cantidad > saldo) {
            return false;
        }
        saldo -= cantidad;
        return true;
    }

    public double getSaldo() {
        return saldo;
    }

    public String toString() {
        return String.format(java.util.Locale.US, "%s: %.2f €", titular, saldo);
    }
}
`,
  );
  w(
    root,
    "E03_CuentaBanco/Main.java",
    `package ${pkg("E03_CuentaBanco")};\nimport java.util.*;\n${jd("Cuenta — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        teclado.useLocale(Locale.US);\n        // TODO\n    }\n}\n`,
  );
  w(
    root,
    "E03_CuentaBanco/Done.java",
    `package ${pkg("E03_CuentaBanco")};
import java.util.Locale;
import java.util.Scanner;
${jd("Cuenta — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        String titular = teclado.nextLine();
        Cuenta cuenta = new Cuenta(titular);
        String linea = teclado.nextLine();
        String[] partes;
        char tipo;
        double cantidad;

        while (!linea.equals("FIN")) {
            partes = linea.split(" ");
            tipo = partes[0].charAt(0);
            cantidad = Double.parseDouble(partes[1]);
            if (cantidad <= 0) {
                System.out.println("Cantidad no válida");
            } else if (tipo == 'I') {
                cuenta.ingresar(cantidad);
                System.out.printf(Locale.US, "Ingreso: %.2f €%n", cantidad);
            } else if (tipo == 'R') {
                if (cuenta.retirar(cantidad)) {
                    System.out.printf(Locale.US, "Retirada: %.2f €%n", cantidad);
                } else {
                    System.out.printf(Locale.US, "Saldo insuficiente: quedan %.2f €%n", cuenta.getSaldo());
                }
            }
            linea = teclado.nextLine();
        }
        System.out.println(cuenta);
    }
}
`,
  );

  // Nominas - simplified Done with Empleado hierarchy in separate files
  const nomPkg = pkg("E04_NominasEmpresa");
  w(root, "E04_NominasEmpresa/Empleado.java", `package ${nomPkg};\n${jd("Empleado abstracto.")}\npublic abstract class Empleado {\n    protected String nombre;\n    public Empleado(String nombre) { this.nombre = nombre; }\n    public abstract double salario();\n    public abstract String tipo();\n    public String getNombre() { return nombre; }\n}\n`);
  w(root, "E04_NominasEmpresa/Fijo.java", `package ${nomPkg};\n${jd("Fijo.")}\npublic class Fijo extends Empleado {\n    private double sueldo;\n    public Fijo(String nombre, double sueldo) { super(nombre); this.sueldo = sueldo; }\n    public double salario() { return sueldo; }\n    public String tipo() { return "fijo"; }\n}\n`);
  w(root, "E04_NominasEmpresa/PorHoras.java", `package ${nomPkg};\n${jd("Por horas.")}\npublic class PorHoras extends Empleado {\n    private int horas;\n    private double precio;\n    public PorHoras(String nombre, int horas, double precio) { super(nombre); this.horas = horas; this.precio = precio; }\n    public double salario() {\n        if (horas <= 160) return horas * precio;\n        return 160 * precio + (horas - 160) * precio * 1.5;\n    }\n    public String tipo() { return "por horas"; }\n}\n`);
  w(root, "E04_NominasEmpresa/Comercial.java", `package ${nomPkg};\n${jd("Comercial.")}\npublic class Comercial extends Empleado {\n    private double base;\n    private double ventas;\n    public Comercial(String nombre, double base, double ventas) { super(nombre); this.base = base; this.ventas = ventas; }\n    public double salario() { return base + ventas * 0.05; }\n    public String tipo() { return "comercial"; }\n}\n`);
  w(root, "E04_NominasEmpresa/Main.java", `package ${nomPkg};\nimport java.util.*;\n${jd("Nóminas — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        teclado.useLocale(Locale.US);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E04_NominasEmpresa/Done.java",
    `package ${nomPkg};
import java.util.Locale;
import java.util.Scanner;
${jd("Nóminas — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        Empleado[] plantilla = new Empleado[cantidad];
        int indice = 0;
        String tipo;
        String nombre;
        double total = 0;
        String mayorNombre = "";
        double mayorSalario = -1;
        double salarioActual;

        while (indice < cantidad) {
            tipo = teclado.next();
            nombre = teclado.next();
            if (tipo.equals("F")) {
                plantilla[indice] = new Fijo(nombre, teclado.nextDouble());
            } else if (tipo.equals("H")) {
                plantilla[indice] = new PorHoras(nombre, teclado.nextInt(), teclado.nextDouble());
            } else {
                plantilla[indice] = new Comercial(nombre, teclado.nextDouble(), teclado.nextDouble());
            }
            indice++;
        }

        indice = 0;
        while (indice < cantidad) {
            salarioActual = plantilla[indice].salario();
            System.out.printf(Locale.US, "%s (%s): %.2f €%n", plantilla[indice].getNombre(), plantilla[indice].tipo(), salarioActual);
            total += salarioActual;
            if (salarioActual > mayorSalario) {
                mayorSalario = salarioActual;
                mayorNombre = plantilla[indice].getNombre();
            }
            indice++;
        }
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Mayor salario: " + mayorNombre);
    }
}
`,
  );
}

// ——— E08 Modelo B ———
{
  const root = path.join(SRC, "E08_ExamenRA246");
  wipeDirs(root);
  w(root, "enunciado.md", `# E08 — 2.ª evaluación Modelo B (Apuntes DAM)\n\nButacas · César · Inventario · Socios. Ver \`../FUENTES.md\`.\n`);
  const pkg = (e) => `ev2.EX2.E08_ExamenRA246.${e}`;

  w(root, "E01_ButacasCine/Main.java", `package ${pkg("E01_ButacasCine")};\nimport java.util.Scanner;\n${jd("Butacas — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E01_ButacasCine/Done.java",
    `package ${pkg("E01_ButacasCine")};
import java.util.Scanner;
${jd("Butacas — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean[][] sala = new boolean[4][6];
        int fila = teclado.nextInt();
        int butaca = teclado.nextInt();
        int libres = sala.length * sala[0].length;
        int indiceFila;
        int indiceButaca;

        while (!(fila == 0 && butaca == 0)) {
            if (fila < 1 || fila > sala.length || butaca < 1 || butaca > sala[0].length) {
                System.out.println("Butaca " + fila + "-" + butaca + " no existe");
            } else if (sala[fila - 1][butaca - 1]) {
                System.out.println("Butaca " + fila + "-" + butaca + " ya ocupada");
            } else {
                sala[fila - 1][butaca - 1] = true;
                libres--;
            }
            fila = teclado.nextInt();
            butaca = teclado.nextInt();
        }

        indiceFila = 0;
        while (indiceFila < sala.length) {
            System.out.print((indiceFila + 1) + " ");
            indiceButaca = 0;
            while (indiceButaca < sala[indiceFila].length) {
                System.out.print(sala[indiceFila][indiceButaca] ? "X" : ".");
                indiceButaca++;
            }
            System.out.println();
            indiceFila++;
        }
        System.out.println("Libres: " + libres);
    }
}
`,
  );

  w(root, "E02_CifradoCesar/Main.java", `package ${pkg("E02_CifradoCesar")};\nimport java.util.Scanner;\n${jd("César — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E02_CifradoCesar/Done.java",
    `package ${pkg("E02_CifradoCesar")};
import java.util.Scanner;
${jd("César — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int desplazamiento = teclado.nextInt();
        teclado.nextLine();
        String mensaje = teclado.nextLine();
        StringBuilder cifrado = new StringBuilder();
        int cambiadas = 0;
        int posicion = 0;
        char letra;
        int base;
        int offset;
        int shift = ((desplazamiento % 26) + 26) % 26;

        while (posicion < mensaje.length()) {
            letra = mensaje.charAt(posicion);
            if (letra >= 'a' && letra <= 'z') {
                base = 'a';
                offset = (letra - base + shift) % 26;
                cifrado.append((char) (base + offset));
                cambiadas++;
            } else if (letra >= 'A' && letra <= 'Z') {
                base = 'A';
                offset = (letra - base + shift) % 26;
                cifrado.append((char) (base + offset));
                cambiadas++;
            } else {
                cifrado.append(letra);
            }
            posicion++;
        }
        System.out.println("Cifrado: " + cifrado);
        System.out.println("Letras cambiadas: " + cambiadas);
    }
}
`,
  );

  const inv = pkg("E03_InventarioTienda");
  w(root, "E03_InventarioTienda/Producto.java", `package ${inv};\n${jd("Producto.")}\npublic class Producto {\n    private String codigo;\n    private double precio;\n    private int stock;\n    public Producto(String codigo, double precio, int stock) {\n        this.codigo = codigo; this.precio = precio; this.stock = stock;\n    }\n    public String getCodigo() { return codigo; }\n    public boolean vender(int unidades) {\n        if (unidades > stock) return false;\n        stock -= unidades; return true;\n    }\n    public void reponer(int unidades) { stock += unidades; }\n    public double valor() { return stock * precio; }\n    public int getStock() { return stock; }\n}\n`);
  w(root, "E03_InventarioTienda/Main.java", `package ${inv};\nimport java.util.*;\n${jd("Inventario — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        teclado.useLocale(Locale.US);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E03_InventarioTienda/Done.java",
    `package ${inv};
import java.util.Locale;
import java.util.Scanner;
${jd("Inventario — resuelto.")}
public class Done {
    static Producto buscar(Producto[] lista, String codigo) {
        int indice = 0;
        while (indice < lista.length) {
            if (lista[indice].getCodigo().equals(codigo)) {
                return lista[indice];
            }
            indice++;
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        Producto[] lista = new Producto[cantidad];
        int indice = 0;
        String linea;
        String[] partes;
        Producto encontrado;
        double valorTotal = 0;

        while (indice < cantidad) {
            lista[indice] = new Producto(teclado.next(), teclado.nextDouble(), teclado.nextInt());
            indice++;
        }
        teclado.nextLine();
        linea = teclado.nextLine();
        while (!linea.equals("FIN")) {
            partes = linea.split(" ");
            encontrado = buscar(lista, partes[1]);
            if (partes[0].equals("V")) {
                if (encontrado == null) {
                    System.out.println("No existe el producto " + partes[1]);
                } else if (!encontrado.vender(Integer.parseInt(partes[2]))) {
                    System.out.println("Stock insuficiente de " + partes[1] + " (quedan " + encontrado.getStock() + ")");
                }
            } else if (partes[0].equals("R")) {
                if (encontrado == null) {
                    System.out.println("No existe el producto " + partes[1]);
                } else {
                    encontrado.reponer(Integer.parseInt(partes[2]));
                }
            }
            linea = teclado.nextLine();
        }
        indice = 0;
        while (indice < cantidad) {
            System.out.printf(Locale.US, "%s: %d unidades · %.2f €%n", lista[indice].getCodigo(), lista[indice].getStock(), lista[indice].valor());
            valorTotal += lista[indice].valor();
            indice++;
        }
        System.out.printf(Locale.US, "Valor total: %.2f €%n", valorTotal);
    }
}
`,
  );

  const soc = pkg("E04_SociosGimnasio");
  w(root, "E04_SociosGimnasio/Socio.java", `package ${soc};\n${jd("Socio abstracto.")}\npublic abstract class Socio {\n    protected String nombre;\n    protected int meses;\n    public Socio(String nombre, int meses) { this.nombre = nombre; this.meses = meses; }\n    public abstract double importe();\n    public abstract String modalidad();\n    public String getNombre() { return nombre; }\n    public int getMeses() { return meses; }\n}\n`);
  w(root, "E04_SociosGimnasio/Basico.java", `package ${soc};\n${jd("Básico.")}\npublic class Basico extends Socio {\n    public Basico(String n, int m) { super(n, m); }\n    public double importe() { return meses * 25; }\n    public String modalidad() { return "básico"; }\n}\n`);
  w(root, "E04_SociosGimnasio/Premium.java", `package ${soc};\n${jd("Premium.")}\npublic class Premium extends Socio {\n    public Premium(String n, int m) { super(n, m); }\n    public double importe() {\n        double total = meses * 40;\n        if (meses >= 12) total *= 0.9;\n        return total;\n    }\n    public String modalidad() { return "premium"; }\n}\n`);
  w(root, "E04_SociosGimnasio/Estudiante.java", `package ${soc};\n${jd("Estudiante.")}\npublic class Estudiante extends Socio {\n    public Estudiante(String n, int m) { super(n, m); }\n    public double importe() {\n        if (meses <= 10) return meses * 18;\n        return 10 * 18 + (meses - 10) * 25;\n    }\n    public String modalidad() { return "estudiante"; }\n}\n`);
  w(root, "E04_SociosGimnasio/Main.java", `package ${soc};\nimport java.util.*;\n${jd("Socios — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        teclado.useLocale(Locale.US);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E04_SociosGimnasio/Done.java",
    `package ${soc};
import java.util.Locale;
import java.util.Scanner;
${jd("Socios — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        Socio[] socios = new Socio[cantidad];
        int indice = 0;
        String tipo;
        String nombre;
        int meses;
        double total = 0;
        String masPaga = "";
        double maxImporte = -1;
        double actual;
        String etiquetaMes;

        while (indice < cantidad) {
            tipo = teclado.next();
            nombre = teclado.next();
            meses = teclado.nextInt();
            if (tipo.equals("B")) {
                socios[indice] = new Basico(nombre, meses);
            } else if (tipo.equals("P")) {
                socios[indice] = new Premium(nombre, meses);
            } else {
                socios[indice] = new Estudiante(nombre, meses);
            }
            indice++;
        }

        indice = 0;
        while (indice < cantidad) {
            actual = socios[indice].importe();
            etiquetaMes = socios[indice].getMeses() == 1 ? "1 mes" : socios[indice].getMeses() + " meses";
            System.out.printf(Locale.US, "%s (%s, %s): %.2f €%n", socios[indice].getNombre(), socios[indice].modalidad(), etiquetaMes, actual);
            total += actual;
            if (actual > maxImporte) {
                maxImporte = actual;
                masPaga = socios[indice].getNombre();
            }
            indice++;
        }
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Socio que más paga: " + masPaga);
    }
}
`,
  );
}

console.log("EX2 E08+E09 generados");
