package ev2.EX2.E10_ExamenRA246.E01_ParkingPlazas;

import java.util.Scanner;

/**
 * Parking — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean[][] parking = new boolean[5][4];
        String operacion;
        int fila;
        int columna;
        int libres = 20;
        int filaActual;
        int columnaActual;

        operacion = teclado.next();
        while (!operacion.equals("0")) {
            fila = teclado.nextInt();
            columna = teclado.nextInt();
            if (fila < 1 || fila > 5 || columna < 1 || columna > 4) {
                System.out.println("Plaza " + fila + "-" + columna + " no existe");
            } else if (operacion.equals("E")) {
                if (parking[fila - 1][columna - 1]) {
                    System.out.println("Plaza " + fila + "-" + columna + " ya ocupada");
                } else {
                    parking[fila - 1][columna - 1] = true;
                    libres--;
                }
            } else if (operacion.equals("S")) {
                if (!parking[fila - 1][columna - 1]) {
                    System.out.println("Plaza " + fila + "-" + columna + " ya libre");
                } else {
                    parking[fila - 1][columna - 1] = false;
                    libres++;
                }
            }
            operacion = teclado.next();
        }
        teclado.nextInt();

        filaActual = 0;
        while (filaActual < 5) {
            System.out.print((filaActual + 1) + " ");
            columnaActual = 0;
            while (columnaActual < 4) {
                System.out.print(parking[filaActual][columnaActual] ? "X" : ".");
                columnaActual++;
            }
            System.out.println();
            filaActual++;
        }
        System.out.println("Libres: " + libres);
    }
}
