package ev2.EX2.E08_ExamenRA246.E01_ButacasCine;
import java.util.Scanner;
/**
 * Butacas — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean[][] sala = new boolean[4][6];
        int fila = teclado.nextInt();
        int butaca = teclado.nextInt();
        int libres = 24;
        int f;
        int b;

        while (!(fila == 0 && butaca == 0)) {
            if (fila < 1 || fila > 4 || butaca < 1 || butaca > 6) {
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

        f = 0;
        while (f < 4) {
            System.out.print((f + 1) + " ");
            b = 0;
            while (b < 6) {
                System.out.print(sala[f][b] ? "X" : ".");
                b++;
            }
            System.out.println();
            f++;
        }
        System.out.println("Libres: " + libres);
    }
}
