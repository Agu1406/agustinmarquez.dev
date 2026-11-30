package ev1.ut2_controlflujometodos.u03bucles.teoria;

import java.util.Scanner;

/**
 * OBJETIVO: comprobar el tipo con {@code hasNextInt}/{@code hasNextDouble}
 * antes de leer, para no romper el programa con una excepcion.
 *
 * Relacionado con Galicia viaxe (U2T3).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 18/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_ValidarEntradaScanner {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad;

        System.out.print("Edad (entero): ");

        if (!teclado.hasNextInt()) {
            System.out.println("Dato no valido");
            return;
        }

        edad = teclado.nextInt();
        if (edad < 0 || edad > 120) {
            System.out.println("Fuera de rango");
        } else {
            System.out.println("Edad leida: " + edad);
        }
    }
}
