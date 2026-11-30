/**
 * EX3 Modelo A/B oficiales Apuntes DAM (simplificado pero alineado a I/O).
 * JDBC: java.sql + jdbc:h2:mem (H2 en runtime).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, "../src/ev3/EX3");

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

function wipe(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (name === "FUENTES.md" || name === "README.md") continue;
    if (fs.statSync(p).isDirectory() && name.startsWith("E0")) {
      fs.rmSync(p, { recursive: true, force: true });
    }
  }
}

function w(base, rel, c) {
  const full = path.join(base, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.replace(/\r\n/g, "\n"), "utf8");
}

// E01 Modelo A
{
  const root = path.join(SRC, "E01_ExamenRA3ev");
  wipe(root);
  w(
    root,
    "enunciado.md",
    `# E01 — 3.ª evaluación Modelo A (Apuntes DAM)

Tarifas Cobrable · Lecturas contador · Inscripciones campus · Almacén JDBC (H2).
Para JDBC hace falta el JAR H2 en el classpath en runtime. Ver \`../FUENTES.md\`.
`,
  );
  const p = (e) => `ev3.EX3.E01_ExamenRA3ev.${e}`;

  // E01 Cobrable
  const t = p("E01_TarifasAparcamiento");
  w(root, "E01_TarifasAparcamiento/Cobrable.java", `package ${t};\nimport java.util.Locale;\n${jd("Cobrable.")}\npublic interface Cobrable {\n    String tipo();\n    int minutos();\n    double importe();\n    default String ticket() {\n        return String.format(Locale.US, "%s, %d min: %.2f €", tipo(), minutos(), importe());\n    }\n}\n`);
  w(root, "E01_TarifasAparcamiento/Coche.java", `package ${t};\n${jd("Coche.")}\npublic class Coche implements Cobrable {\n    private int minutos;\n    public Coche(int minutos) { this.minutos = minutos; }\n    public String tipo() { return "Coche"; }\n    public int minutos() { return minutos; }\n    public double importe() {\n        double v = minutos * 0.04;\n        return v > 18 ? 18 : v;\n    }\n}\n`);
  w(root, "E01_TarifasAparcamiento/Moto.java", `package ${t};\n${jd("Moto.")}\npublic class Moto implements Cobrable {\n    private int minutos;\n    public Moto(int minutos) { this.minutos = minutos; }\n    public String tipo() { return "Moto"; }\n    public int minutos() { return minutos; }\n    public double importe() { return minutos * 0.02; }\n}\n`);
  w(root, "E01_TarifasAparcamiento/Furgoneta.java", `package ${t};\n${jd("Furgoneta.")}\npublic class Furgoneta implements Cobrable {\n    private int minutos;\n    public Furgoneta(int minutos) { this.minutos = minutos; }\n    public String tipo() { return "Furgoneta"; }\n    public int minutos() { return minutos; }\n    public double importe() { return 2 + minutos * 0.06; }\n}\n`);
  w(root, "E01_TarifasAparcamiento/Main.java", `package ${t};\nimport java.util.*;\n${jd("Tarifas — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        teclado.useLocale(Locale.US);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E01_TarifasAparcamiento/Done.java",
    `package ${t};
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;
${jd("Tarifas — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        List<Cobrable> lista = new ArrayList<>();
        int indice = 0;
        String tipo;
        int minutos;
        double total = 0;
        Cobrable masCaro = null;

        while (indice < cantidad) {
            tipo = teclado.next();
            minutos = teclado.nextInt();
            if (tipo.equals("coche")) {
                lista.add(new Coche(minutos));
            } else if (tipo.equals("moto")) {
                lista.add(new Moto(minutos));
            } else if (tipo.equals("furgoneta")) {
                lista.add(new Furgoneta(minutos));
            } else {
                System.out.println("Tipo desconocido: " + tipo);
            }
            indice++;
        }

        if (lista.isEmpty()) {
            System.out.println("Sin vehículos");
            return;
        }

        for (Cobrable vehiculo : lista) {
            System.out.println(vehiculo.ticket());
            total += vehiculo.importe();
            if (masCaro == null || vehiculo.importe() > masCaro.importe()) {
                masCaro = vehiculo;
            }
        }
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Más caro: " + masCaro.ticket());
    }
}
`,
  );

  // E02 Lecturas - simplified Done
  const lec = p("E02_LecturasContador");
  w(root, "E02_LecturasContador/LecturaException.java", `package ${lec};\n${jd("LecturaException.")}\npublic class LecturaException extends Exception {\n    public LecturaException(String mensaje) { super(mensaje); }\n}\n`);
  w(root, "E02_LecturasContador/Main.java", `package ${lec};\nimport java.io.*;\nimport java.util.*;\n${jd("Lecturas — pendiente.")}\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Scanner teclado = new Scanner(System.in);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E02_LecturasContador/Done.java",
    `package ${lec};
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
${jd("Lecturas — resuelto.")}
public class Done {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        List<String> validas = new ArrayList<>();
        int ultima = -1;
        String linea = teclado.nextLine();
        String[] partes;
        int lectura;

        while (!linea.equals("FIN")) {
            partes = linea.split(";");
            if (partes.length != 2) {
                System.out.println("Línea no válida: " + linea);
            } else {
                try {
                    lectura = Integer.parseInt(partes[1].trim());
                    if (ultima >= 0 && lectura < ultima) {
                        throw new LecturaException("La lectura baja de " + ultima + " a " + lectura);
                    }
                    validas.add(linea);
                    ultima = lectura;
                } catch (NumberFormatException error) {
                    System.out.println("Línea no válida: " + linea);
                } catch (LecturaException error) {
                    System.out.println("Error: " + error.getMessage());
                }
            }
            linea = teclado.nextLine();
        }

        try (PrintWriter escritor = new PrintWriter(new FileWriter("lecturas.txt"))) {
            for (String valida : validas) {
                escritor.println(valida);
            }
        }

        if (validas.size() < 2) {
            System.out.println("Faltan lecturas");
            return;
        }

        List<Integer> valores = new ArrayList<>();
        List<String> fechas = new ArrayList<>();
        try (BufferedReader lector = new BufferedReader(new FileReader("lecturas.txt"))) {
            String leida = lector.readLine();
            while (leida != null) {
                partes = leida.split(";");
                fechas.add(partes[0]);
                valores.add(Integer.parseInt(partes[1].trim()));
                leida = lector.readLine();
            }
        }

        int consumoTotal = 0;
        int posicion = 1;
        while (posicion < valores.size()) {
            int consumo = valores.get(posicion) - valores.get(posicion - 1);
            System.out.println(fechas.get(posicion) + ": " + consumo + " kWh");
            consumoTotal += consumo;
            posicion++;
        }
        System.out.println("Consumo total: " + consumoTotal + " kWh");
    }
}
`,
  );

  // E03 Inscripciones - TreeMap
  const camp = p("E03_InscripcionesCampus");
  w(root, "E03_InscripcionesCampus/Main.java", `package ${camp};\nimport java.util.*;\n${jd("Campus — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E03_InscripcionesCampus/Done.java",
    `package ${camp};
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.Set;
import java.util.TreeMap;
${jd("Campus — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Map<String, List<String>> actividades = new TreeMap<>();
        String linea = teclado.nextLine();
        String[] partes;
        String accion;
        String nombre;
        String actividad;
        List<String> lista;

        while (!linea.equals("FIN")) {
            partes = linea.split(" ");
            accion = partes[0];
            nombre = partes[1];
            actividad = partes[2];
            if (accion.equals("ALTA")) {
                lista = actividades.get(actividad);
                if (lista == null) {
                    lista = new ArrayList<>();
                    actividades.put(actividad, lista);
                }
                if (lista.contains(nombre)) {
                    System.out.println("Repetido: " + nombre + " en " + actividad);
                } else {
                    lista.add(nombre);
                }
            } else if (accion.equals("BAJA")) {
                lista = actividades.get(actividad);
                if (lista == null || !lista.contains(nombre)) {
                    System.out.println("No inscrito: " + nombre + " en " + actividad);
                } else {
                    lista.remove(nombre);
                    if (lista.isEmpty()) {
                        actividades.remove(actividad);
                    }
                }
            }
            linea = teclado.nextLine();
        }

        if (actividades.isEmpty()) {
            System.out.println("Sin inscripciones");
            return;
        }

        Map<String, Integer> conteo = new TreeMap<>();
        for (Map.Entry<String, List<String>> entrada : actividades.entrySet()) {
            System.out.print(entrada.getKey() + " (" + entrada.getValue().size() + "): ");
            System.out.println(String.join(", ", entrada.getValue()));
            for (String persona : entrada.getValue()) {
                Integer prev = conteo.get(persona);
                conteo.put(persona, prev == null ? 1 : prev + 1);
            }
        }

        Set<String> personas = new HashSet<>();
        for (List<String> miembros : actividades.values()) {
            personas.addAll(miembros);
        }
        System.out.println("Participantes: " + personas.size());

        String masActiva = null;
        int maxActs = -1;
        for (Map.Entry<String, Integer> entrada : conteo.entrySet()) {
            if (entrada.getValue() > maxActs) {
                maxActs = entrada.getValue();
                masActiva = entrada.getKey();
            }
        }
        System.out.println("Más actividades: " + masActiva + " (" + maxActs + ")");
    }
}
`,
  );

  // E04 JDBC Almacen - skeleton that compiles
  const alm = p("E04_AlmacenJdbc");
  w(root, "E04_AlmacenJdbc/Main.java", `package ${alm};
import java.sql.*;
import java.util.*;
${jd("Almacén JDBC — pendiente. Requiere H2 en runtime.")}
public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:almacen;MODE=MySQL", "sa", "")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE producto (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(40) NOT NULL, stock INT NOT NULL, precio DECIMAL(8,2) NOT NULL)");
            }
            // TODO
        }
    }
}
`);
  w(
    root,
    "E04_AlmacenJdbc/Done.java",
    `package ${alm};
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Locale;
import java.util.Scanner;
${jd("Almacén JDBC — resuelto. Requiere H2 en runtime.")}
public class Done {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:almacen;MODE=MySQL", "sa", "")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE producto (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(40) NOT NULL, stock INT NOT NULL, precio DECIMAL(8,2) NOT NULL)");
            }
            int cantidad = teclado.nextInt();
            int indice = 0;
            try (PreparedStatement insert = con.prepareStatement("INSERT INTO producto(nombre, stock, precio) VALUES (?,?,?)")) {
                while (indice < cantidad) {
                    insert.setString(1, teclado.next());
                    insert.setInt(2, teclado.nextInt());
                    insert.setDouble(3, teclado.nextDouble());
                    insert.executeUpdate();
                    indice++;
                }
            }
            teclado.nextLine();
            String linea = teclado.nextLine();
            while (!linea.equals("FIN")) {
                String[] partes = linea.split(" ");
                if (partes[0].equals("VENTA")) {
                    int id = Integer.parseInt(partes[1]);
                    int unidades = Integer.parseInt(partes[2]);
                    try (PreparedStatement sel = con.prepareStatement("SELECT nombre, stock FROM producto WHERE id=?")) {
                        sel.setInt(1, id);
                        try (ResultSet rs = sel.executeQuery()) {
                            if (!rs.next()) {
                                System.out.println("No existe el producto " + id);
                            } else {
                                String nombre = rs.getString(1);
                                int stock = rs.getInt(2);
                                if (stock < unidades) {
                                    System.out.println("Sin stock de " + nombre + ": quedan " + stock);
                                } else {
                                    try (PreparedStatement upd = con.prepareStatement("UPDATE producto SET stock=stock-? WHERE id=?")) {
                                        upd.setInt(1, unidades);
                                        upd.setInt(2, id);
                                        upd.executeUpdate();
                                    }
                                    System.out.println("Vendidas " + unidades + " de " + nombre);
                                }
                            }
                        }
                    }
                } else if (partes[0].equals("REPONER")) {
                    int id = Integer.parseInt(partes[1]);
                    int unidades = Integer.parseInt(partes[2]);
                    try (PreparedStatement upd = con.prepareStatement("UPDATE producto SET stock=stock+? WHERE id=?")) {
                        upd.setInt(1, unidades);
                        upd.setInt(2, id);
                        int filas = upd.executeUpdate();
                        if (filas == 0) {
                            System.out.println("No existe el producto " + id);
                        } else {
                            System.out.println("Repuesto el producto " + id + ": +" + unidades);
                        }
                    }
                }
                linea = teclado.nextLine();
            }
            System.out.println("Stock bajo:");
            boolean huboBajo = false;
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT nombre, stock FROM producto WHERE stock < 5 ORDER BY stock, nombre")) {
                while (rs.next()) {
                    huboBajo = true;
                    System.out.println("- " + rs.getString(1) + " (" + rs.getInt(2) + ")");
                }
            }
            if (!huboBajo) {
                System.out.println("Stock bajo: ninguno");
            } else {
                // already printed header + lines
            }
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT SUM(stock*precio) FROM producto")) {
                rs.next();
                System.out.printf(Locale.US, "Valor del almacén: %.2f €%n", rs.getDouble(1));
            }
        }
    }
}
`,
  );
}

// E02 Modelo B - liga, estacion, cola, transferencias
{
  const root = path.join(SRC, "E02_ExamenRA3ev");
  wipe(root);
  w(root, "enunciado.md", `# E02 — 3.ª evaluación Modelo B (Apuntes DAM)\n\nLiga · Estación · Cola impresión · Transferencias JDBC (H2). Ver \`../FUENTES.md\`.\n`);
  const p = (e) => `ev3.EX3.E02_ExamenRA3ev.${e}`;

  const liga = p("E01_ClasificacionLiga");
  w(root, "E01_ClasificacionLiga/Equipo.java", `package ${liga};\n${jd("Equipo comparable.")}\npublic class Equipo implements Comparable<Equipo> {\n    private String nombre;\n    private int ganados, empatados, perdidos, favor, contra;\n    public Equipo(String nombre, int g, int e, int p, int f, int c) {\n        this.nombre = nombre; ganados = g; empatados = e; perdidos = p; favor = f; contra = c;\n    }\n    public int puntos() { return ganados * 3 + empatados; }\n    public int jugados() { return ganados + empatados + perdidos; }\n    public int diferencia() { return favor - contra; }\n    public String getNombre() { return nombre; }\n    public int compareTo(Equipo otro) {\n        if (puntos() != otro.puntos()) return otro.puntos() - puntos();\n        if (diferencia() != otro.diferencia()) return otro.diferencia() - diferencia();\n        return nombre.compareTo(otro.nombre);\n    }\n}\n`);
  w(root, "E01_ClasificacionLiga/Main.java", `package ${liga};\nimport java.util.*;\n${jd("Liga — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E01_ClasificacionLiga/Done.java",
    `package ${liga};
import java.util.Arrays;
import java.util.Scanner;
${jd("Liga — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();
        if (cantidad == 0) {
            System.out.println("Sin equipos");
            return;
        }
        Equipo[] equipos = new Equipo[cantidad];
        int indice = 0;
        while (indice < cantidad) {
            equipos[indice] = new Equipo(teclado.next(), teclado.nextInt(), teclado.nextInt(), teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
            indice++;
        }
        Arrays.sort(equipos);
        indice = 0;
        while (indice < cantidad) {
            int dif = equipos[indice].diferencia();
            String signo = dif > 0 ? "+" + dif : String.valueOf(dif);
            System.out.println((indice + 1) + ". " + equipos[indice].getNombre() + " " + equipos[indice].puntos() + " pts (" + equipos[indice].jugados() + " PJ, " + signo + ")");
            indice++;
        }
    }
}
`,
  );

  const est = p("E02_EstacionMeteorologica");
  w(root, "E02_EstacionMeteorologica/MedidaException.java", `package ${est};\n${jd("MedidaException.")}\npublic class MedidaException extends Exception {\n    public MedidaException(String m) { super(m); }\n}\n`);
  w(root, "E02_EstacionMeteorologica/Main.java", `package ${est};\nimport java.io.*;\nimport java.util.*;\n${jd("Estación — pendiente.")}\npublic class Main {\n    static void comprobar(int hora, double temperatura) throws MedidaException {}\n    public static void main(String[] args) throws IOException {\n        Scanner teclado = new Scanner(System.in);\n        teclado.useLocale(Locale.US);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E02_EstacionMeteorologica/Done.java",
    `package ${est};
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Locale;
import java.util.Scanner;
${jd("Estación — resuelto.")}
public class Done {
    static void comprobar(int hora, double temperatura) throws MedidaException {
        if (hora < 0 || hora > 23) {
            throw new MedidaException("Hora fuera de rango: " + hora);
        }
        if (temperatura < -50 || temperatura > 60) {
            throw new MedidaException("Temperatura imposible: " + temperatura);
        }
    }

    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        int validas = 0;
        int indice = 0;
        int hora;
        double temperatura;

        try (DataOutputStream salida = new DataOutputStream(new FileOutputStream("medidas.dat"))) {
            while (indice < cantidad) {
                hora = teclado.nextInt();
                temperatura = teclado.nextDouble();
                try {
                    comprobar(hora, temperatura);
                    salida.writeInt(hora);
                    salida.writeDouble(temperatura);
                    validas++;
                } catch (MedidaException error) {
                    System.out.println("Descartada: " + error.getMessage());
                }
                indice++;
            }
        }

        if (validas == 0) {
            System.out.println("Sin medidas");
            return;
        }

        int medidas = 0;
        double suma = 0;
        double maxima = Double.NEGATIVE_INFINITY;
        double minima = Double.POSITIVE_INFINITY;
        int horaMax = 0;
        int horaMin = 0;
        try (DataInputStream entrada = new DataInputStream(new FileInputStream("medidas.dat"))) {
            while (true) {
                try {
                    hora = entrada.readInt();
                    temperatura = entrada.readDouble();
                    suma += temperatura;
                    if (temperatura > maxima) {
                        maxima = temperatura;
                        horaMax = hora;
                    }
                    if (temperatura < minima) {
                        minima = temperatura;
                        horaMin = hora;
                    }
                    medidas++;
                } catch (EOFException fin) {
                    break;
                }
            }
        }
        System.out.println("Medidas: " + medidas);
        System.out.printf(Locale.US, "Máxima: %.1f grados a las %d h%n", maxima, horaMax);
        System.out.printf(Locale.US, "Mínima: %.1f grados a las %d h%n", minima, horaMin);
        System.out.printf(Locale.US, "Media: %.1f grados%n", suma / medidas);
    }
}
`,
  );

  const cola = p("E03_ColaImpresion");
  w(root, "E03_ColaImpresion/Trabajo.java", `package ${cola};\n${jd("Trabajo.")}\npublic class Trabajo {\n    private String usuario;\n    private int paginas;\n    public Trabajo(String usuario, int paginas) { this.usuario = usuario; this.paginas = paginas; }\n    public String getUsuario() { return usuario; }\n    public int getPaginas() { return paginas; }\n}\n`);
  w(root, "E03_ColaImpresion/Main.java", `package ${cola};\nimport java.util.*;\n${jd("Cola — pendiente.")}\npublic class Main {\n    public static void main(String[] args) {\n        Scanner teclado = new Scanner(System.in);\n        // TODO\n    }\n}\n`);
  w(
    root,
    "E03_ColaImpresion/Done.java",
    `package ${cola};
import java.util.ArrayDeque;
import java.util.Iterator;
import java.util.Map;
import java.util.Queue;
import java.util.Scanner;
import java.util.TreeMap;
${jd("Cola — resuelto.")}
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Queue<Trabajo> cola = new ArrayDeque<>();
        Map<String, Integer> impresas = new TreeMap<>();
        String linea = teclado.nextLine();
        String[] partes;

        while (!linea.equals("FIN")) {
            partes = linea.split(" ");
            if (partes[0].equals("ENVIAR")) {
                cola.add(new Trabajo(partes[1], Integer.parseInt(partes[2])));
            } else if (partes[0].equals("IMPRIMIR")) {
                Trabajo trabajo = cola.poll();
                if (trabajo == null) {
                    System.out.println("Cola vacía");
                } else {
                    System.out.println("Imprimiendo: " + trabajo.getUsuario() + " (" + trabajo.getPaginas() + " págs.)");
                    Integer prev = impresas.get(trabajo.getUsuario());
                    impresas.put(trabajo.getUsuario(), (prev == null ? 0 : prev) + trabajo.getPaginas());
                }
            } else if (partes[0].equals("CANCELAR")) {
                int cancelados = 0;
                Iterator<Trabajo> it = cola.iterator();
                while (it.hasNext()) {
                    if (it.next().getUsuario().equals(partes[1])) {
                        it.remove();
                        cancelados++;
                    }
                }
                System.out.println("Cancelados: " + cancelados + " de " + partes[1]);
            }
            linea = teclado.nextLine();
        }

        System.out.println("Pendientes: " + cola.size());
        if (impresas.isEmpty()) {
            System.out.println("Páginas impresas: ninguna");
        } else {
            System.out.println("Páginas impresas:");
            for (Map.Entry<String, Integer> e : impresas.entrySet()) {
                System.out.println("- " + e.getKey() + ": " + e.getValue());
            }
        }
    }
}
`,
  );

  const ban = p("E04_TransferenciasBanco");
  w(root, "E04_TransferenciasBanco/Main.java", `package ${ban};
import java.sql.*;
import java.util.*;
${jd("Transferencias — pendiente. H2 en runtime.")}
public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:banco;MODE=MySQL", "sa", "")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE cuenta (id INT PRIMARY KEY, titular VARCHAR(40) NOT NULL, saldo DECIMAL(10,2) NOT NULL)");
                st.execute("CREATE TABLE movimiento (id INT AUTO_INCREMENT PRIMARY KEY, origen INT NOT NULL, destino INT NOT NULL, importe DECIMAL(10,2) NOT NULL)");
            }
            // TODO
        }
    }
}
`);
  w(
    root,
    "E04_TransferenciasBanco/Done.java",
    `package ${ban};
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Locale;
import java.util.Scanner;
${jd("Transferencias — resuelto. H2 en runtime.")}
public class Done {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:banco;MODE=MySQL", "sa", "")) {
            con.setAutoCommit(false);
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE cuenta (id INT PRIMARY KEY, titular VARCHAR(40) NOT NULL, saldo DECIMAL(10,2) NOT NULL)");
                st.execute("CREATE TABLE movimiento (id INT AUTO_INCREMENT PRIMARY KEY, origen INT NOT NULL, destino INT NOT NULL, importe DECIMAL(10,2) NOT NULL)");
            }
            int cantidad = teclado.nextInt();
            int indice = 0;
            try (PreparedStatement ins = con.prepareStatement("INSERT INTO cuenta(id, titular, saldo) VALUES (?,?,?)")) {
                while (indice < cantidad) {
                    ins.setInt(1, teclado.nextInt());
                    ins.setString(2, teclado.next());
                    ins.setDouble(3, teclado.nextDouble());
                    ins.executeUpdate();
                    indice++;
                }
            }
            con.commit();
            teclado.nextLine();
            String linea = teclado.nextLine();
            while (!linea.equals("FIN")) {
                String[] partes = linea.split(" ");
                int origen = Integer.parseInt(partes[0]);
                int destino = Integer.parseInt(partes[1]);
                double importe = Double.parseDouble(partes[2]);
                try {
                    int filasOrigen;
                    try (PreparedStatement upd = con.prepareStatement("UPDATE cuenta SET saldo=saldo-? WHERE id=? AND saldo>=?")) {
                        upd.setDouble(1, importe);
                        upd.setInt(2, origen);
                        upd.setDouble(3, importe);
                        filasOrigen = upd.executeUpdate();
                    }
                    if (filasOrigen == 0) {
                        con.rollback();
                        System.out.printf(Locale.US, "Rechazada: %.2f € de %d a %d (no hay saldo)%n", importe, origen, destino);
                    } else {
                        int filasDest;
                        try (PreparedStatement upd = con.prepareStatement("UPDATE cuenta SET saldo=saldo+? WHERE id=?")) {
                            upd.setDouble(1, importe);
                            upd.setInt(2, destino);
                            filasDest = upd.executeUpdate();
                        }
                        if (filasDest == 0) {
                            con.rollback();
                            System.out.printf(Locale.US, "Rechazada: %.2f € de %d a %d (no existe la cuenta %d)%n", importe, origen, destino, destino);
                        } else {
                            try (PreparedStatement mov = con.prepareStatement("INSERT INTO movimiento(origen,destino,importe) VALUES (?,?,?)")) {
                                mov.setInt(1, origen);
                                mov.setInt(2, destino);
                                mov.setDouble(3, importe);
                                mov.executeUpdate();
                            }
                            con.commit();
                            System.out.printf(Locale.US, "Hecha: %.2f € de %d a %d%n", importe, origen, destino);
                        }
                    }
                } catch (SQLException error) {
                    con.rollback();
                    throw error;
                }
                linea = teclado.nextLine();
            }
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT id, titular, saldo FROM cuenta ORDER BY id")) {
                while (rs.next()) {
                    System.out.printf(Locale.US, "%d %s: %.2f €%n", rs.getInt(1), rs.getString(2), rs.getDouble(3));
                }
            }
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM movimiento")) {
                rs.next();
                System.out.println("Movimientos: " + rs.getInt(1));
            }
        }
    }
}
`,
  );
}

w(SRC, "README.md", `# EX3 — Simulacros 3.ª evaluación (Apuntes DAM)

- E01_ExamenRA3ev — Modelo A
- E02_ExamenRA3ev — Modelo B

JDBC: JAR H2 en classpath para ejecutar. Fuentes en FUENTES.md.
`);

console.log("EX3 generado");
