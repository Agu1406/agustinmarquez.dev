package ev1.EX1.E13_ExamenRA2.E04_ActaPartido;

import java.util.Scanner;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: completar el main usando readInt y printf.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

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

        // Escribe aqui la lectura de los datos

        // Escribe aqui el acta
    }
}
