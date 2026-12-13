package ev1.ut2_controlflujometodos.u03bucles.teoria;

import java.util.Scanner;

/**
 * Teoria: bucle {@code for} en Java.
 *
 * Objetivo: tabla de multiplicar (7 fija o leida) y tablas anidadas del 1 al 5.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_For {

    public static void main(String[] args) {
        Scanner teclado;
        int tabla;
        int multiplicador;
        int fila;
        int columna;

        teclado = new Scanner(System.in);
        System.out.print("\nTabla del numero (Enter para usar 7): ");
        if (teclado.hasNextInt()) {
            tabla = teclado.nextInt();
        } else {
            tabla = 7;
            teclado.nextLine();
        }
        for (multiplicador = 1; multiplicador <= 10; multiplicador++) {
            System.out.println(tabla + " x " + multiplicador + " = " + (tabla * multiplicador));
        }

        System.out.println("\nTablas del 1 al 5 con for anidado");
        for (fila = 1; fila <= 5; fila++) {
            for (columna = 1; columna <= 10; columna++) {
                System.out.print(fila + "x" + columna + "=" + (fila * columna) + "\t");
            }
            System.out.println();
        }
    }
}
