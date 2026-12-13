package ev2.ut4_colecciones.u01arrays.teoria;

import java.util.Scanner;

/**
 * Repaso arrays 1D/2D y bucles con menu.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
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
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - Array 1D\n"
                    + "[2] - Array 2D\n"
                    + "[3] - While 0..3\n"
                    + "[4] - For suma 1D\n"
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
