package ev1.EX1.E07_ExamenRA2.E01_FacturaLuz;
import java.util.Locale;
import java.util.Scanner;
/**
 * Factura luz — resuelto.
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
        int kwh = teclado.nextInt();
        int kw = teclado.nextInt();
        double energia = 0;
        double potencia;
        double iva;
        double total;
        if (kwh < 0 || kw <= 0) {
            System.out.println("Datos no válidos");
            return;
        }

        if (kwh <= 100) {
            energia = kwh * 0.12;
        } else if (kwh <= 300) {
            energia = 100 * 0.12 + (kwh - 100) * 0.15;
        } else {
            energia = 100 * 0.12 + 200 * 0.15 + (kwh - 300) * 0.20;
        }
        potencia = kw * 1.20;
        iva = (energia + potencia) * 0.21;
        total = energia + potencia + iva;

        System.out.printf(Locale.US, "Energía: %.2f €%n", energia);
        System.out.printf(Locale.US, "Potencia: %.2f €%n", potencia);
        System.out.printf(Locale.US, "IVA: %.2f €%n", iva);
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
    }
}
