package ev2.EX2.E02_ExamenRA246.E04_NominasEmpresa;

import java.util.Locale;
import java.util.Scanner;

/**
 * Nóminas — resuelto.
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
        Empleado[] plantilla = new Empleado[cantidad];
        int indice = 0;
        String tipo;
        String nombre;
        double total = 0;
        String mayorNombre = "";
        double mayorSalario = -1;
        double salarioActual;

        while (indice < cantidad) {
            tipo = teclado.next();
            nombre = teclado.next();
            if (tipo.equals("F")) {
                plantilla[indice] = new Fijo(nombre, teclado.nextDouble());
            } else if (tipo.equals("H")) {
                plantilla[indice] = new PorHoras(nombre, teclado.nextInt(), teclado.nextDouble());
            } else {
                plantilla[indice] = new Comercial(nombre, teclado.nextDouble(), teclado.nextDouble());
            }
            indice++;
        }

        indice = 0;
        while (indice < cantidad) {
            salarioActual = plantilla[indice].salario();
            System.out.printf(Locale.US, "%s (%s): %.2f €%n", plantilla[indice].getNombre(), plantilla[indice].tipo(), salarioActual);
            total += salarioActual;
            if (salarioActual > mayorSalario) {
                mayorSalario = salarioActual;
                mayorNombre = plantilla[indice].getNombre();
            }
            indice++;
        }
        System.out.printf(Locale.US, "Total: %.2f €%n", total);
        System.out.println("Mayor salario: " + mayorNombre);
    }
}
