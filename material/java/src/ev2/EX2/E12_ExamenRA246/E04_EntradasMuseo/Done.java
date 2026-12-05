package ev2.EX2.E12_ExamenRA246.E04_EntradasMuseo;

import java.util.Locale;
import java.util.Scanner;

/**
 * Entradas museo — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        Entrada[] entradas = new Entrada[cantidad];
        int indice = 0;
        String tipo;
        String nombre;
        double total = 0;
        String mayorNombre = "";
        double mayorImporte = -1;
        double importeActual;

        while (indice < cantidad) {
            tipo = teclado.next();
            nombre = teclado.next();
            if (tipo.equals("G")) {
                entradas[indice] = new General(nombre);
            } else if (tipo.equals("E")) {
                entradas[indice] = new Estudiante(nombre);
            } else {
                entradas[indice] = new Familia(nombre, teclado.nextInt());
            }
            indice++;
        }

        indice = 0;
        while (indice < cantidad) {
            importeActual = entradas[indice].importe();
            System.out.printf(Locale.US, "%s (%s): %.2f €%n", entradas[indice].getNombre(), entradas[indice].tipo(), importeActual);
            total += importeActual;
            if (importeActual > mayorImporte) {
                mayorImporte = importeActual;
                mayorNombre = entradas[indice].getNombre();
            }
            indice++;
        }
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Más cara: " + mayorNombre);
    }
}
