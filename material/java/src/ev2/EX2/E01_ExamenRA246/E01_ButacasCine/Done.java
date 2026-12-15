package ev2.EX2.E01_ExamenRA246.E01_ButacasCine;

import java.util.Scanner;

/**
 * Butacas — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean[][] sala;
        int fila, butaca, libres, indiceFila, indiceButaca;

        sala = new boolean[4][6];
        libres = sala.length * sala[0].length;

        fila = teclado.nextInt();
        butaca = teclado.nextInt();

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
                if (sala[indiceFila][indiceButaca]) {
                    System.out.print("X");
                } else {
                    System.out.print(".");
                }
                indiceButaca++;
            }
            System.out.println();
            indiceFila++;
        }
        System.out.println("Libres: " + libres);
    }
}
