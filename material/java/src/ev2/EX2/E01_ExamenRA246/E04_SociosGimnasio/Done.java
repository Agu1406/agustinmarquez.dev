package ev2.EX2.E01_ExamenRA246.E04_SociosGimnasio;
import java.util.Scanner;

/**
 * Socios — resuelto.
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
        Socio[] socios;
        String tipo, nombre, masPaga, etiquetaMes;
        int cantidad, indice, meses;
        double total, maxImporte, actual;
        total = 0;
        maxImporte = -1;
        masPaga = "";

        cantidad = teclado.nextInt();
        socios = new Socio[cantidad];

        indice = 0;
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
            if (socios[indice].getMeses() == 1) {
                etiquetaMes = "1 mes";
            } else {
                etiquetaMes = socios[indice].getMeses() + " meses";
            }
            System.out.printf("%s (%s, %s): %.2f €%n", socios[indice].getNombre(),
                    socios[indice].modalidad(), etiquetaMes, actual);
            total = total + actual;
            if (actual > maxImporte) {
                maxImporte = actual;
                masPaga = socios[indice].getNombre();
            }
            indice++;
        }
        System.out.printf("Total: %.2f €%n", total);
        System.out.println("Socio que más paga: " + masPaga);
    }
}
