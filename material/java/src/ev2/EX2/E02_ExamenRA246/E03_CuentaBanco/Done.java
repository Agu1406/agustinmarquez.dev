package ev2.EX2.E02_ExamenRA246.E03_CuentaBanco;
import java.util.Scanner;

/**
 * Cuenta — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cuenta cuenta;
        String titular, cadena;
        String[] trozos;
        char opcion;
        double cantidad;
        boolean salir;
        cantidad = 0;
        opcion = ' ';
        salir = false;

        titular = teclado.nextLine();
        cuenta = new Cuenta(titular);

        while (!salir) {
            cadena = teclado.nextLine();
            trozos = cadena.split(" ");

            if (trozos.length == 1) {
                opcion = trozos[0].charAt(0);
            } else {
                opcion = trozos[0].charAt(0);
                cantidad = Double.parseDouble(trozos[1]);
            }

            if (cadena.equals("FIN")) {
                System.out.println(cuenta.toString());
                salir = true;
            } else if (cantidad <= 0) {
                System.out.println("Cantidad no válida");
            } else if (opcion == 'I') {
                cuenta.ingresar(cantidad);
                System.out.printf("Ingreso: %.2f €%n", cantidad);
            } else if (opcion == 'R') {
                if (cuenta.retirar(cantidad)) {
                    System.out.printf("Retirada: %.2f €%n", cantidad);
                } else {
                    System.out.printf("Saldo insuficiente: quedan %.2f €%n", cuenta.getSaldo());
                }
            }
        }
    }
}
