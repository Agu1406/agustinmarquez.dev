package ev1.EX1.E13_ExamenRA2.E04_ActaPartido;

import java.util.Scanner;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar el main usando readInt y printf.
 *
 * SOLUCION: leer N y puntos; cabecera; filas %7d%8d y " *" si puntos
 * mayores que 20; total del equipo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    /**
     * Lee un entero de un intervalo y repite la pregunta hasta obtenerlo.
     *
     * @param teclado lector del teclado
     * @param prompt  pregunta que se muestra antes de cada lectura
     * @param min     valor minimo admitido
     * @param max     valor maximo admitido
     * @return el primer entero leido que esta entre min y max
     */
    public static int readInt(Scanner teclado, String prompt,
                              int min, int max) {
        int value;
        boolean valid;

        value = 0;
        do {
            System.out.print(prompt);
            valid = teclado.hasNextInt();
            if (valid) {
                value = teclado.nextInt();
                valid = value >= min && value <= max;
            }
            teclado.nextLine();
            if (!valid) {
                System.out.println("Escribe un entero de " + min
                        + " a " + max);
            }
        } while (!valid);
        return value;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int jugadores;
        int total;
        int posicion;
        int[] puntos;
        String marca;

        jugadores = readInt(teclado, "Jugadores: ", 1, 6);
        puntos = new int[jugadores];
        for (posicion = 0; posicion < jugadores; posicion++) {
            puntos[posicion] = readInt(teclado,
                    "Puntos " + (posicion + 1) + ": ", 0, 60);
        }

        System.out.println();
        System.out.println("Jugador  Puntos");
        total = 0;
        for (posicion = 0; posicion < jugadores; posicion++) {
            total = total + puntos[posicion];
            if (puntos[posicion] > 20) {
                marca = " *";
            } else {
                marca = "";
            }
            System.out.printf("%7d%8d%s%n", posicion + 1, puntos[posicion],
                    marca);
        }
        System.out.println("Total: " + total + " puntos");
    }
}
