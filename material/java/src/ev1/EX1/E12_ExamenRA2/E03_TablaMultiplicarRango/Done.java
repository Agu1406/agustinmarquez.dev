package ev1.EX1.E12_ExamenRA2.E03_TablaMultiplicarRango;

import java.util.Locale;
import java.util.Scanner;

/**
 * Ver enunciado.md del examen E12.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static void tabla(int numero) {
        int factor = 1;
        while (factor <= 10) {
            System.out.println(numero + " x " + factor + " = " + (numero * factor));
            factor++;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int inicio = teclado.nextInt();
        int fin = teclado.nextInt();
        if (inicio > fin) {
            System.out.println("Intervalo no valido");
            return;
        }
        int actual = inicio;
        while (actual <= fin) {
            tabla(actual);
            actual++;
        }
    }
}
