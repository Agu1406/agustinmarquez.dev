package ev2.EX2.E02_ExamenRA246.E03_CuentaBanco;

import java.util.Locale;
import java.util.Scanner;
/**
 * Cuenta — resuelto.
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
        String titular = teclado.nextLine();
        Cuenta cuenta = new Cuenta(titular);
        String linea = teclado.nextLine();
        String[] partes;
        char tipo;
        double cantidad;

        while (!linea.equals("FIN")) {
            partes = linea.split(" ");
            tipo = partes[0].charAt(0);
            cantidad = Double.parseDouble(partes[1]);
            if (cantidad <= 0) {
                System.out.println("Cantidad no válida");
            } else if (tipo == 'I') {
                cuenta.ingresar(cantidad);
                System.out.printf(Locale.US, "Ingreso: %.2f €%n", cantidad);
            } else if (tipo == 'R') {
                if (cuenta.retirar(cantidad)) {
                    System.out.printf(Locale.US, "Retirada: %.2f €%n", cantidad);
                } else {
                    System.out.printf(Locale.US, "Saldo insuficiente: quedan %.2f €%n", cuenta.getSaldo());
                }
            }
            linea = teclado.nextLine();
        }
        System.out.println(cuenta);
    }
}
