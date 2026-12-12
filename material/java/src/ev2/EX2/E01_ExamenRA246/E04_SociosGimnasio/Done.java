package ev2.EX2.E01_ExamenRA246.E04_SociosGimnasio;

import java.util.Locale;
import java.util.Scanner;

/**
 * Socios — resuelto.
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
        int cantidad = teclado.nextInt();
        Socio[] socios = new Socio[cantidad];
        int indice = 0;
        String tipo;
        String nombre;
        int meses;
        double total = 0;
        String masPaga = "";
        double maxImporte = -1;
        double actual;
        String etiquetaMes;

        while (indice < cantidad) {
            tipo = teclado.next();
            nombre = teclado.next();
            meses = teclado.nextInt();
            if (tipo.equals("B")) {
                socios[indice] = new Basico(nombre, meses);
            } else if (tipo.equals("P")) {
                socios[indice] = new Premium(nombre, meses);
            } else {
                socios[indice] = new Estudiante(nombre, meses);
            }
            indice++;
        }

        indice = 0;
        while (indice < cantidad) {
            actual = socios[indice].importe();
            etiquetaMes = socios[indice].getMeses() == 1 ? "1 mes" : socios[indice].getMeses() + " meses";
            System.out.printf(Locale.US, "%s (%s, %s): %.2f €%n", socios[indice].getNombre(), socios[indice].modalidad(), etiquetaMes, actual);
            total += actual;
            if (actual > maxImporte) {
                maxImporte = actual;
                masPaga = socios[indice].getNombre();
            }
            indice++;
        }
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Socio que más paga: " + masPaga);
    }
}
