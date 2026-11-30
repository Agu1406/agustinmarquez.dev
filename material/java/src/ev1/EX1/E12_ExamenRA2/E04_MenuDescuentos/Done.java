package ev1.EX1.E12_ExamenRA2.E04_MenuDescuentos;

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
    static double totalConDescuento(double importe, int socio) {
        double descuento = 0;
        if (socio == 1 && importe >= 50) {
            descuento = importe * 0.10;
        } else if (socio == 1) {
            descuento = importe * 0.05;
        }
        return importe - descuento;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int opcion = teclado.nextInt();
        while (opcion != 2) {
            if (opcion == 1) {
                double importe = teclado.nextDouble();
                int socio = teclado.nextInt();
                System.out.printf(Locale.US, "Total: %.2f%n", totalConDescuento(importe, socio));
            } else {
                System.out.println("Opcion no valida");
            }
            opcion = teclado.nextInt();
        }
    }
}
