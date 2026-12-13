/**
 * Plan secciones E–I: strings, arrays, arraylist, avanzado, POO juego.
 * Uso: node scripts/apply-plan-e-i.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "src");
const footer = ` * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

function w(rel, body) {
  const p = path.join(root, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, body.replaceAll("\r\n", "\n"), "utf8");
}

function rmDir(rel) {
  const p = path.join(root, rel);
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}

// --- E. Strings ---
w(
  "ev1/ut3_stringsyenvolventes/teoria/U01_StringInmutabilidad.java",
  `package ev1.ut3_stringsyenvolventes.teoria;

/**
 * Teoria: inmutabilidad de {@link String}.
 *
${footer}
 */
public class U01_StringInmutabilidad {

    public static void main(String[] args) {
        String original;
        String referenciaMisma;
        String concatenado;
        String conMas;
        String nombre1;
        String nombre2;
        String literalA;
        String literalB;
        String conNew;

        original = "Hola";
        referenciaMisma = original;
        concatenado = original.concat(" mundo");
        conMas = original + "!";
        System.out.println("original: " + original);
        System.out.println("concatenado: " + concatenado);
        System.out.println("con +: " + conMas);

        nombre1 = "Daniel";
        nombre2 = "Agustin";
        nombre1 += " Masso";
        System.out.println("tras +=: " + nombre1);
        nombre2.concat(" Pina");
        System.out.println("concat sin asignar: " + nombre2);
        nombre2 = nombre2.concat(" Pina");
        System.out.println("concat asignado: " + nombre2);

        literalA = "Ana";
        literalB = "Ana";
        conNew = new String("Ana");
        System.out.println("literalA == literalB: " + (literalA == literalB));
        System.out.println("literalA == conNew: " + (literalA == conNew));
        System.out.println("literalA.equals(conNew): " + literalA.equals(conNew));
        System.out.println("original == referenciaMisma: " + (original == referenciaMisma));
    }
}
`,
);

w(
  "ev1/ut3_stringsyenvolventes/teoria/U03_StringBuilder.java",
  `package ev1.ut3_stringsyenvolventes.teoria;

/**
 * Teoria: {@link StringBuilder} mutable.
 *
${footer}
 */
public class U03_StringBuilder {

    public static void main(String[] args) {
        StringBuilder constructor;
        StringBuilder editable;
        StringBuilder enBucle;
        String conMas;
        int numero;

        constructor = new StringBuilder();
        editable = new StringBuilder("Hola mundo");
        enBucle = new StringBuilder();
        conMas = "";

        constructor.append("Hola").append(' ').append("mundo").append('!');
        System.out.println("StringBuilder: " + constructor);

        editable.insert(4, " bello");
        editable.delete(4, 10);
        editable.setCharAt(0, 'h');
        editable.replace(5, 10, "Java");
        editable.deleteCharAt(editable.length() - 1);
        editable.reverse();
        System.out.println("editable final: " + editable);

        for (numero = 1; numero <= 5; numero++) {
            conMas += numero;
            if (numero < 5) {
                conMas += ", ";
            }
        }
        System.out.println("Con += (String): " + conMas);

        enBucle.append("Numeros: ");
        for (numero = 1; numero <= 5; numero++) {
            enBucle.append(numero);
            if (numero < 5) {
                enBucle.append(", ");
            }
        }
        System.out.println("Con StringBuilder: " + enBucle);
    }
}
`,
);

w(
  "ev1/ut3_stringsyenvolventes/teoria/U04_Envolventes.java",
  `package ev1.ut3_stringsyenvolventes.teoria;

import java.util.Scanner;

/**
 * Teoria: envolventes y conversion desde {@link String}.
 *
${footer}
 */
public class U04_Envolventes {

    public static void main(String[] args) {
        String textoEntero;
        String textoDecimal;
        String cadena;
        int entero;
        int parteEntera;
        int primitivo;
        double decimal;
        double leido;
        Integer envolvente;
        Integer otro;
        Integer caja;
        Scanner teclado;

        textoEntero = "42";
        textoDecimal = "3.14";
        primitivo = 10;
        teclado = new Scanner(System.in);

        entero = Integer.parseInt(textoEntero);
        decimal = Double.parseDouble(textoDecimal);
        envolvente = entero;
        otro = Integer.valueOf("42");
        System.out.println("Entero: " + entero + " Decimal: " + decimal);

        caja = primitivo;
        entero = caja + 5;
        System.out.println("Unboxing: " + entero);
        System.out.println("MAX/MIN: " + Integer.MAX_VALUE + " / " + Integer.MIN_VALUE);
        System.out.println("isDigit: " + Character.isDigit('7'));

        System.out.print("Numero (. o ,): ");
        cadena = teclado.nextLine();
        cadena = cadena.replace(',', '.').trim();
        leido = Double.parseDouble(cadena);
        parteEntera = (int) leido;
        System.out.println("leido=" + leido + " parteEntera=" + parteEntera);
    }
}
`,
);

w(
  "ev1/ut3_stringsyenvolventes/teoria/U06_Repaso.java",
  `package ev1.ut3_stringsyenvolventes.teoria;

import java.util.Scanner;

/**
 * Repaso strings y envolventes con menu.
 *
${footer}
 */
public class U06_Repaso {

    public static void demoInmutabilidad() {
        String base;
        String otra;

        base = "Hola";
        otra = base.concat(" mundo");
        System.out.println("base intacta: " + base + " otra: " + otra);
    }

    public static void demoMetodosString() {
        String texto;

        texto = "Programacion";
        System.out.println("length: " + texto.length());
        System.out.println("substring(0,7): " + texto.substring(0, 7));
        System.out.println("contains(\"gram\"): " + texto.contains("gram"));
    }

    public static void demoStringBuilder() {
        StringBuilder buffer;

        buffer = new StringBuilder();
        buffer.append("a").append("b").append("c");
        System.out.println(buffer.toString());
    }

    public static void demoEnvolventes() {
        int valor;

        valor = Integer.parseInt("25");
        System.out.println("parseInt: " + valor);
    }

    public static void demoEquals() {
        String a;
        String b;

        a = "Java";
        b = new String("Java");
        System.out.println("equals: " + a.equals(b));
        System.out.println("==: " + (a == b));
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Inmutabilidad\\n"
                    + "[2] - Metodos String\\n"
                    + "[3] - StringBuilder\\n"
                    + "[4] - Envolventes parseInt\\n"
                    + "[5] - equals\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoInmutabilidad();
                break;
            case 2:
                demoMetodosString();
                break;
            case 3:
                demoStringBuilder();
                break;
            case 4:
                demoEnvolventes();
                break;
            case 5:
                demoEquals();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
`,
);

// --- F. Arrays ---
w(
  "ev2/ut4_colecciones/u01arrays/teoria/U05_SumarArrays.java",
  `package ev2.ut4_colecciones.u01arrays.teoria;

import java.util.Scanner;

/**
 * Operaciones con dos arrays: suma posicion a posicion, unir, totales e interna.
 *
${footer}
 */
public class U05_SumarArrays {

    public static void imprimir(int[] datos) {
        int indice;

        for (indice = 0; indice < datos.length; indice++) {
            System.out.print(datos[indice] + " ");
        }
        System.out.println();
    }

    public static int[] sumarPosicion(int[] a, int[] b) {
        int[] resultado;
        int indice;

        resultado = new int[a.length];
        for (indice = 0; indice < a.length; indice++) {
            resultado[indice] = a[indice] + b[indice];
        }
        return resultado;
    }

    public static int[] unir(int[] a, int[] b) {
        int[] resultado;
        int indice;
        int destino;

        resultado = new int[a.length + b.length];
        destino = 0;
        for (indice = 0; indice < a.length; indice++) {
            resultado[destino] = a[indice];
            destino++;
        }
        for (indice = 0; indice < b.length; indice++) {
            resultado[destino] = b[indice];
            destino++;
        }
        return resultado;
    }

    public static int sumaTotal(int[] datos) {
        int total;
        int indice;

        total = 0;
        for (indice = 0; indice < datos.length; indice++) {
            total += datos[indice];
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        int[] arrayA;
        int[] arrayB;
        int[] resultado;
        int totalA;
        int totalB;

        teclado = new Scanner(System.in);
        arrayA = new int[] { 1, 2, 3, 4, 5 };
        arrayB = new int[] { 10, 20, 30, 40, 50 };

        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Suma posicion a posicion\\n"
                    + "[2] - Unir A y B\\n"
                    + "[3] - Total A + total B\\n"
                    + "[4] - Suma interna de un array\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                resultado = sumarPosicion(arrayA, arrayB);
                System.out.print("Suma A+B: ");
                imprimir(resultado);
                break;
            case 2:
                resultado = unir(arrayA, arrayB);
                System.out.print("Unido: ");
                imprimir(resultado);
                break;
            case 3:
                totalA = sumaTotal(arrayA);
                totalB = sumaTotal(arrayB);
                System.out.println("totalA=" + totalA + " totalB=" + totalB + " suma=" + (totalA + totalB));
                break;
            case 4:
                System.out.println("Suma arrayA=" + sumaTotal(arrayA));
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
`,
);

w(
  "ev2/ut4_colecciones/u01arrays/teoria/U12_Repaso.java",
  `package ev2.ut4_colecciones.u01arrays.teoria;

import java.util.Scanner;

/**
 * Repaso arrays 1D/2D y bucles con menu.
 *
${footer}
 */
public class U12_Repaso {

    public static void demoUnoD() {
        int[] notas;
        int indice;

        notas = new int[] { 4, 7, 9, 6 };
        notas[0] = 5;
        for (indice = 0; indice < notas.length; indice++) {
            System.out.println("notas[" + indice + "]=" + notas[indice]);
        }
    }

    public static void demoDosD() {
        int[][] tablero;
        int fila;
        int columna;

        tablero = new int[2][3];
        tablero[0][0] = 1;
        tablero[1][2] = 9;
        for (fila = 0; fila < tablero.length; fila++) {
            for (columna = 0; columna < tablero[fila].length; columna++) {
                System.out.print(tablero[fila][columna] + " ");
            }
            System.out.println();
        }
    }

    public static void demoWhile() {
        int numero;

        numero = 0;
        while (numero <= 3) {
            System.out.println("while: " + numero);
            numero++;
        }
    }

    public static void demoForSuma() {
        int[] datos;
        int indice;
        int suma;

        datos = new int[] { 2, 4, 6 };
        suma = 0;
        for (indice = 0; indice < datos.length; indice++) {
            suma += datos[indice];
        }
        System.out.println("suma=" + suma);
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Array 1D\\n"
                    + "[2] - Array 2D\\n"
                    + "[3] - While 0..3\\n"
                    + "[4] - For suma 1D\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoUnoD();
                break;
            case 2:
                demoDosD();
                break;
            case 3:
                demoWhile();
                break;
            case 4:
                demoForSuma();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
`,
);

// --- G. ArrayList repaso ---
w(
  "ev2/ut4_colecciones/u02arraylistymapas/teoria/U12_Repaso.java",
  `package ev2.ut4_colecciones.u02arraylistymapas.teoria;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedList;
import java.util.Scanner;

/**
 * Repaso ArrayList, Map, Set, LinkedList y array primitivo.
 *
${footer}
 */
public class U12_Repaso {

    public static void demoArrayList() {
        ArrayList<String> lista;
        int indice;

        lista = new ArrayList<>();
        lista.add("Ana");
        lista.add("Luis");
        System.out.println("get(0)=" + lista.get(0));
        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    public static void demoHashMap() {
        HashMap<String, Integer> mapa;

        mapa = new HashMap<>();
        mapa.put("Java", 1);
        mapa.put("SQL", 2);
        System.out.println("Java -> " + mapa.get("Java"));
    }

    public static void demoHashSet() {
        HashSet<String> conjunto;

        conjunto = new HashSet<>();
        conjunto.add("rojo");
        conjunto.add("rojo");
        conjunto.add("azul");
        System.out.println(conjunto);
    }

    public static void demoLinkedList() {
        LinkedList<String> lista;

        lista = new LinkedList<>();
        lista.addFirst("primero");
        lista.addLast("ultimo");
        System.out.println("first=" + lista.getFirst() + " last=" + lista.getLast());
    }

    public static void demoArrayPrimitivo() {
        int[] numeros;
        int indice;

        numeros = new int[] { 10, 20, 30 };
        for (indice = 0; indice < numeros.length; indice++) {
            System.out.println(numeros[indice]);
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - ArrayList\\n"
                    + "[2] - HashMap\\n"
                    + "[3] - HashSet\\n"
                    + "[4] - LinkedList\\n"
                    + "[5] - int[] primitivo\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoArrayList();
                break;
            case 2:
                demoHashMap();
                break;
            case 3:
                demoHashSet();
                break;
            case 4:
                demoLinkedList();
                break;
            case 5:
                demoArrayPrimitivo();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
`,
);

// --- H. Avanzado: split files ---
const adv = "ev2/ut4_colecciones/u03avanzadodatos/teoria";
for (const old of ["U01_Genericos.java", "U02_PatternMatcher.java"]) {
  const p = path.join(root, adv, old);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

w(
  `${adv}/U01_GenericosCaja.java`,
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

/**
 * Genericos: clase {@code Caja<T>}.
 *
${footer}
 */
public class U01_GenericosCaja {

    static class Caja<T> {
        private T contenido;

        public void guardar(T valor) {
            contenido = valor;
        }

        public T obtener() {
            return contenido;
        }
    }

    public static void main(String[] args) {
        Caja<String> texto;
        Caja<Integer> numero;

        texto = new Caja<>();
        numero = new Caja<>();
        texto.guardar("Hola");
        numero.guardar(42);
        System.out.println(texto.obtener());
        System.out.println(numero.obtener());
    }
}
`,
);

w(
  `${adv}/U02_GenericosMetodos.java`,
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.ArrayList;
import java.util.List;

/**
 * Metodos genericos {@code mostrar} y {@code mayor}.
 *
${footer}
 */
public class U02_GenericosMetodos {

    static <T> void mostrar(List<T> lista) {
        int indice;

        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    static <T extends Comparable<T>> T mayor(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        List<Integer> enteros;
        List<String> nombres;

        enteros = new ArrayList<>();
        enteros.add(3);
        enteros.add(9);
        nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        mostrar(enteros);
        mostrar(nombres);
        System.out.println("mayor int: " + mayor(3, 9));
        System.out.println("mayor String: " + mayor("Ana", "Luis"));
    }
}
`,
);

w(
  `${adv}/U03_GenericosComodines.java`,
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.ArrayList;
import java.util.List;

/**
 * Comodin {@code ? extends Number} para sumar listas numericas.
 *
${footer}
 */
public class U03_GenericosComodines {

    static double sumar(List<? extends Number> lista) {
        double total;
        int indice;

        total = 0;
        for (indice = 0; indice < lista.size(); indice++) {
            total += lista.get(indice).doubleValue();
        }
        return total;
    }

    public static void main(String[] args) {
        List<Integer> enteros;
        List<Double> decimales;

        enteros = new ArrayList<>();
        enteros.add(2);
        enteros.add(3);
        decimales = new ArrayList<>();
        decimales.add(1.5);
        decimales.add(2.5);
        System.out.println("suma enteros: " + sumar(enteros));
        System.out.println("suma decimales: " + sumar(decimales));
    }
}
`,
);

w(
  `${adv}/U04_PatternMatches.java`,
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.regex.Pattern;

/**
 * {@code Pattern.compile} y {@code matches} para codigos.
 *
${footer}
 */
public class U04_PatternMatches {

    public static void main(String[] args) {
        Pattern patronCodigo;
        String codigoValido;
        String codigoCorto;

        patronCodigo = Pattern.compile("\\\\d{5}");
        codigoValido = "28013";
        codigoCorto = "2801";
        System.out.println(codigoValido + " -> " + patronCodigo.matcher(codigoValido).matches());
        System.out.println(codigoCorto + " -> " + patronCodigo.matcher(codigoCorto).matches());
    }
}
`,
);

w(
  `${adv}/U05_PatternFindGrupos.java`,
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * {@code find} y grupos de captura.
 *
${footer}
 */
public class U05_PatternFindGrupos {

    public static void main(String[] args) {
        Pattern patronNumero;
        Matcher buscador;
        String texto;
        Pattern patronFecha;
        Matcher fechaMatcher;
        String fecha;

        patronNumero = Pattern.compile("\\\\d+");
        texto = "Pedido 15: 3 cafes";
        buscador = patronNumero.matcher(texto);
        while (buscador.find()) {
            System.out.println(buscador.group());
        }

        patronFecha = Pattern.compile("(\\\\d{2})/(\\\\d{2})/(\\\\d{4})");
        fecha = "25/12/2026";
        fechaMatcher = patronFecha.matcher(fecha);
        if (fechaMatcher.matches()) {
            System.out.println("Dia=" + fechaMatcher.group(1) + " Mes=" + fechaMatcher.group(2));
        }
    }
}
`,
);

w(
  `${adv}/U06_PatternReemplazo.java`,
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

/**
 * {@code replaceAll} para normalizar espacios.
 *
${footer}
 */
public class U06_PatternReemplazo {

    public static void main(String[] args) {
        String sucio;
        String limpio;

        sucio = "uno   dos    tres";
        limpio = sucio.replaceAll("\\\\s+", " ");
        System.out.println("[" + limpio + "]");
    }
}
`,
);

w(
  `${adv}/U07_Repaso.java`,
  `package ev2.ut4_colecciones.u03avanzadodatos.teoria;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
import java.util.regex.Pattern;

/**
 * Repaso genericos y regex con menu.
 *
${footer}
 */
public class U07_Repaso {

    static class Caja<T> {
        private T valor;

        void guardar(T v) {
            valor = v;
        }

        T obtener() {
            return valor;
        }
    }

    static <T> void mostrar(List<T> lista) {
        int indice;

        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    public static void demoCaja() {
        Caja<String> caja;

        caja = new Caja<>();
        caja.guardar("DAM");
        System.out.println(caja.obtener());
    }

    public static void demoMetodoGenerico() {
        List<String> datos;

        datos = new ArrayList<>();
        datos.add("uno");
        datos.add("dos");
        mostrar(datos);
    }

    public static void demoMatches() {
        System.out.println(Pattern.matches("\\\\d{3}", "123"));
    }

    public static void demoFind() {
        String texto;

        texto = "a1b22c";
        System.out.println(texto.replaceAll("\\\\d+", "#"));
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Caja generica\\n"
                    + "[2] - Metodo generico\\n"
                    + "[3] - matches\\n"
                    + "[4] - find/replace\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoCaja();
                break;
            case 2:
                demoMetodoGenerico();
                break;
            case 3:
                demoMatches();
                break;
            case 4:
                demoFind();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
`,
);

// --- I. POO: practica juego + U08_Repaso ---
const pkgJuego = "ev2/ut5_pooexcepcionesio/u01poobasica/practicas/internojuego";
const pkgRepaso = "ev2/ut5_pooexcepcionesio/u01poobasica/teoria/U08_Repaso";
const pkgJuegoJava = "ev2.ut5_pooexcepcionesio.u01poobasica.practicas.internojuego";
const pkgRepasoJava = "ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U08_Repaso";

w(
  `${pkgJuego}/Jugador.java`,
  `package ${pkgJuegoJava};

/**
 * Practica interna: jugador de videojuego.
 *
${footer}
 */
public class Jugador {
    public String nombre;
    public int edad;
    public boolean online;
    public double saldo;

    public Jugador(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
        this.online = false;
        this.saldo = 0.0;
    }
}
`,
);

w(
  `${pkgJuego}/Partida.java`,
  `package ${pkgJuegoJava};

/**
 * Practica interna: partida de videojuego.
 *
${footer}
 */
public class Partida {
    public String nombreMapa;
    public int maxJugadores;
    public boolean clasificada;

    public Partida(String nombreMapa, int maxJugadores, boolean clasificada) {
        this.nombreMapa = nombreMapa;
        this.maxJugadores = maxJugadores;
        this.clasificada = clasificada;
    }
}
`,
);

w(
  `${pkgJuego}/Inventario.java`,
  `package ${pkgJuegoJava};

/**
 * Practica interna: inventario de videojuego.
 *
${footer}
 */
public class Inventario {
    public String objeto;
    public int cantidad;
    public double pesoTotal;

    public Inventario(String objeto, int cantidad, double pesoTotal) {
        this.objeto = objeto;
        this.cantidad = cantidad;
        this.pesoTotal = pesoTotal;
    }
}
`,
);

w(
  `${pkgJuego}/Main.java`,
  `package ${pkgJuegoJava};

/**
 * Demo que une jugador, partida e inventario (practica interna).
 *
${footer}
 */
public class Main {

    public static void main(String[] args) {
        Jugador jugador1;
        Jugador jugador2;
        Partida partida;
        Inventario inventario;

        jugador1 = new Jugador("Diego", 19);
        jugador2 = new Jugador("Lucia", 21);
        partida = new Partida("Bosque Sombrio", 10, true);
        inventario = new Inventario("Pocion", 3, 1.2);

        jugador1.online = true;
        jugador1.saldo = 25.75;
        jugador2.saldo = 8.40;

        System.out.println(jugador1.nombre + " saldo=" + jugador1.saldo);
        System.out.println(partida.nombreMapa + " max=" + partida.maxJugadores);
        System.out.println(inventario.objeto + " x" + inventario.cantidad);
    }
}
`,
);

rmDir("ev2/ut5_pooexcepcionesio/u01poobasica/teoria/U08_Jugador");
rmDir("ev2/ut5_pooexcepcionesio/u01poobasica/teoria/U09_Partida");
rmDir("ev2/ut5_pooexcepcionesio/u01poobasica/teoria/U10_Inventario");
rmDir("ev2/ut5_pooexcepcionesio/u01poobasica/teoria/U11_EjemploObjetosJuego");
rmDir("ev2/ut5_pooexcepcionesio/u01poobasica/teoria/U12_PooBasica");
rmDir("ev2/ut5_pooexcepcionesio/u01poobasica/teoria/U13_RepasoMoto");

w(
  `${pkgRepaso}/Moto.java`,
  `package ${pkgRepasoJava};

/**
 * Modelo Moto para repaso POO basica.
 *
${footer}
 */
public class Moto {

    private String matricula;
    private String marca;
    private String titular;
    private int velocidadMax;
    private boolean itv;

    public Moto(String matricula, String marca, String titular, int velocidadMax) {
        this.matricula = matricula;
        this.marca = marca;
        this.titular = titular;
        this.velocidadMax = velocidadMax;
        this.itv = true;
    }

    public void hacerRuido() {
        System.out.println("Runnnnnn");
    }

    @Override
    public String toString() {
        return "Moto " + marca + " (" + matricula + ") titular " + titular;
    }
}
`,
);

w(
  `${pkgRepaso}/Main.java`,
  `package ${pkgRepasoJava};

import java.util.Scanner;

/**
 * Repaso Moto con menu.
 *
${footer}
 */
public class Main {

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        Moto moto1;
        Moto moto2;

        teclado = new Scanner(System.in);
        moto1 = new Moto("ABC123", "Kawasaki", "Daniel", 180);
        moto2 = new Moto("DF5432", "Yamaha", "Agustin", 120);

        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Crear motos (ya creadas, mostrar datos)\\n"
                    + "[2] - hacerRuido\\n"
                    + "[3] - toString\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                System.out.println("Motos en memoria:");
                System.out.println(moto1);
                System.out.println(moto2);
                break;
            case 2:
                moto1.hacerRuido();
                moto2.hacerRuido();
                break;
            case 3:
                System.out.println(moto1.toString());
                System.out.println(moto2.toString());
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}
`,
);

console.log("apply-plan-e-i: listo");