package ev1.ut2_controlflujometodos.u05repaso.teoria;

import java.util.Scanner;

/**
 * Repaso UT2: tablas de multiplicar con menu (una tabla o bloque 1..5).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_TablasMenu {

    public static void tablaDe(int numero) {
        int multiplicador;

        for (multiplicador = 1; multiplicador <= 10; multiplicador++) {
            System.out.println(numero + " x " + multiplicador + " = " + (numero * multiplicador));
        }
    }

    public static void tablasUnoACinco() {
        int fila;
        int columna;

        for (fila = 1; fila <= 5; fila++) {
            System.out.println("\nTabla del " + fila);
            for (columna = 1; columna <= 10; columna++) {
                System.out.println(fila + " x " + columna + " = " + (fila * columna));
            }
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        int numeroTabla;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\n¡Opciones del menu!\n"
                    + "[1] - Tabla de un numero\n"
                    + "[2] - Tablas del 1 al 5\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                System.out.print("Numero de la tabla: ");
                numeroTabla = teclado.nextInt();
                tablaDe(numeroTabla);
                break;
            case 2:
                tablasUnoACinco();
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
