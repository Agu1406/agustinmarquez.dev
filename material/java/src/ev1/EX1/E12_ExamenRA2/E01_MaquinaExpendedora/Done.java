package ev1.EX1.E12_ExamenRA2.E01_MaquinaExpendedora;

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
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int codigo = teclado.nextInt();
        double pago = teclado.nextDouble();
        double precio = 0;
        if (codigo == 1) {
            precio = 0.80;
        } else if (codigo == 2) {
            precio = 1.20;
        } else if (codigo == 3) {
            precio = 1.50;
        } else {
            System.out.println("Datos no validos");
            return;
        }
        if (pago < 0) {
            System.out.println("Datos no validos");
            return;
        }
        if (pago < precio) {
            System.out.println("Pago insuficiente");
            return;
        }
        System.out.println("Producto servido");
        System.out.printf(Locale.US, "Cambio: %.2f%n", pago - precio);
    }
}
