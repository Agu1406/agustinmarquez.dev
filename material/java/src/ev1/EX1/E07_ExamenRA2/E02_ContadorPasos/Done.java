package ev1.EX1.E07_ExamenRA2.E02_ContadorPasos;
import java.util.Locale;
import java.util.Scanner;
/**
 * Pasos — resuelto (sin arrays: 7 lecturas).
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
        int dia = 1;
        int suma = 0;
        int activos = 0;
        int mejorDia = 1;
        int maxPasos = Integer.MIN_VALUE;
        int racha = 0;
        int mejorRacha = 0;
        int pasosHoy;

        while (dia <= 7) {
            pasosHoy = teclado.nextInt();
            suma += pasosHoy;
            if (pasosHoy > 10000) {
                activos++;
                racha++;
                if (racha > mejorRacha) {
                    mejorRacha = racha;
                }
            } else {
                racha = 0;
            }
            if (pasosHoy > maxPasos) {
                maxPasos = pasosHoy;
                mejorDia = dia;
            }
            dia++;
        }

        System.out.printf(Locale.US, "Media: %.1f pasos%n", suma / 7.0);
        System.out.println("Días activos: " + activos);
        System.out.println("Mejor día: " + mejorDia + " (" + maxPasos + " pasos)");
        System.out.println("Racha más larga: " + mejorRacha);
    }
}
