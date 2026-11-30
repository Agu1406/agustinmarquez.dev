package ev1.EX1.E12_ExamenRA2.E02_TicketCompra;

import java.util.Locale;
import java.util.Scanner;

/**
 * Ticket — resuelto.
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
        teclado.useLocale(Locale.US);
        int lineas = teclado.nextInt();
        int articulos = 0;
        double total = 0;
        double maxLinea = -1;
        int lineaMasCara = 1;
        int numeroLinea = 1;
        int unidades;
        double precio;
        double importeLinea;
        double descuento;
        double aPagar;

        if (lineas == 0) {
            System.out.println("Sin artículos");
            return;
        }

        while (numeroLinea <= lineas) {
            unidades = teclado.nextInt();
            precio = teclado.nextDouble();
            importeLinea = unidades * precio;
            articulos += unidades;
            total += importeLinea;
            if (importeLinea > maxLinea) {
                maxLinea = importeLinea;
                lineaMasCara = numeroLinea;
            }
            numeroLinea++;
        }

        System.out.println("Artículos: " + articulos);
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Línea más cara: " + lineaMasCara);
        descuento = 0;
        if (total > 50) {
            descuento = total * 0.10;
            System.out.printf(Locale.US, "Descuento: %.2f €%n", descuento);
        }
        aPagar = total - descuento;
        System.out.printf(Locale.US, "A pagar: %.2f €%n", aPagar);
    }
}
