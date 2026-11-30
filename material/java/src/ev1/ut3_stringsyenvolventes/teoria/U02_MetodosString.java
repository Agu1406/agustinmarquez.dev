package ev1.ut3_stringsyenvolventes.teoria;

import java.util.Scanner;

/**
 * Teoria 3.2: metodos principales de {@link String}.
 *
 * Objetivo: usar {@code length}, {@code charAt}, {@code substring}, {@code indexOf},
 * {@code contains}, {@code trim}, {@code replace}, {@code split}, {@code startsWith},
 * {@code endsWith} y {@code compareTo} / {@code compareToIgnoreCase}. El resultado de
 * compareTo es negativo, cero o positivo segun el orden lexicografico.
 *
 * Bloque anterior: {@link U01_StringInmutabilidad}. Siguiente: {@link U03_StringBuilder}.
 * Practica del bloque en {@code ejercicios/pendientes} y {@code ejercicios/resueltos},
 * del E11 al E20.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 08/08/2026
 * @see U01_StringInmutabilidad
 * @see U03_StringBuilder
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_MetodosString {

    public static void main(String[] args) {
        /*
         * Posiciones => [0][1][2][3][4][5][6][7][8][9][10][11]
         * Valores    => [D][a][n][i][e][l][ ][M][a][s][s][o]
         * length     => 12
         */
        String nombreCompleto = "Daniel Masso";
        String nombre;
        String apellido;
        String texto = "Programacion";
        String sucio = "   Programacion en Java   ";
        String lenguajes = "Java Python C++";
        String[] partes;
        String x = "casa";
        String y = "caso";
        String a = "Java";
        String b = "java";
        String leido;
        int orden;
        int posicion;
        Scanner teclado = new Scanner(System.in);

        System.out.println("length: " + nombreCompleto.length());
        System.out.println("charAt(0) nombre: " + nombreCompleto.charAt(0));
        System.out.println("charAt(7) apellido: " + nombreCompleto.charAt(7));

        // substring(inicio, fin): fin exclusivo
        nombre = nombreCompleto.substring(0, 6);
        apellido = nombreCompleto.substring(7);
        System.out.println("substring nombre: " + nombre);
        System.out.println("substring apellido: " + apellido);
        System.out.println("Programacion substring(0, 7): " + texto.substring(0, 7));
        System.out.println("Programacion substring(7):    " + texto.substring(7));

        // indexOf devuelve -1 si no encuentra; contains devuelve boolean
        System.out.println("indexOf('a'): " + texto.indexOf('a'));
        System.out.println("indexOf(\"gram\"): " + texto.indexOf("gram"));
        System.out.println("contains(\"ramac\"): " + texto.contains("ramac"));

        // trim y replace devuelven un String nuevo
        System.out.println("trim: [" + sucio.trim() + "]");
        System.out.println("replace: " + sucio.trim().replace("Java", "Python"));

        // split devuelve un array de Strings
        partes = lenguajes.split(" ");
        for (posicion = 0; posicion < partes.length; posicion++) {
            System.out.println("parte " + posicion + ": " + partes[posicion]);
        }

        System.out.println("startsWith(\"Prog\"): " + texto.startsWith("Prog"));
        System.out.println("endsWith(\"cion\"): " + texto.endsWith("cion"));

        // equals distingue mayusculas; equalsIgnoreCase no
        System.out.println("equals: " + a.equals(b));
        System.out.println("equalsIgnoreCase: " + a.equalsIgnoreCase(b));

        // compareTo: <0 si this va antes, 0 si iguales, >0 si this va despues
        orden = x.compareTo(y);
        System.out.println("compareTo(\"casa\", \"caso\"): " + orden);
        if (orden < 0) {
            System.out.println("\"casa\" va antes que \"caso\"");
        } else if (orden > 0) {
            System.out.println("\"casa\" va despues que \"caso\"");
        } else {
            System.out.println("Son iguales en orden");
        }
        System.out.println("compareToIgnoreCase(\"Java\", \"java\"): " + a.compareToIgnoreCase(b));

        // indexOf + Scanner: partir nombre y apellido por el primer espacio
        System.out.print("Introduce tu nombre completo --> ");
        leido = teclado.nextLine();
        posicion = leido.indexOf(' ');
        if (posicion >= 0) {
            System.out.println("Nombre: " + leido.substring(0, posicion));
            System.out.println("Apellido: " + leido.substring(posicion + 1));
        } else {
            System.out.println("Sin espacio; cadena completa: " + leido);
        }
    }
}
