package ev2.EX2.E10_ExamenRA246.E04_VehiculosPeaje;

import java.util.Locale;
import java.util.Scanner;

/**
 * Peaje — resuelto.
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
        Vehiculo[] cola = new Vehiculo[cantidad];
        int indice = 0;
        String tipo;
        String matricula;
        int ejes;
        double total = 0;
        String mayorMatricula = "";
        double mayorImporte = -1;
        double importeActual;

        while (indice < cantidad) {
            tipo = teclado.next();
            matricula = teclado.next();
            ejes = teclado.nextInt();
            if (tipo.equals("C")) {
                cola[indice] = new Coche(matricula, ejes);
            } else if (tipo.equals("M")) {
                cola[indice] = new Moto(matricula, ejes);
            } else {
                cola[indice] = new Camion(matricula, ejes);
            }
            indice++;
        }

        indice = 0;
        while (indice < cantidad) {
            importeActual = cola[indice].importe();
            System.out.printf(Locale.US, "%s (%s): %.2f €%n", cola[indice].getMatricula(), cola[indice].tipo(), importeActual);
            total += importeActual;
            if (importeActual > mayorImporte) {
                mayorImporte = importeActual;
                mayorMatricula = cola[indice].getMatricula();
            }
            indice++;
        }
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Mayor peaje: " + mayorMatricula);
    }
}
