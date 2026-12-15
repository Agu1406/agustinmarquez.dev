package ev2.EX2.E02_ExamenRA246.E04_NominasEmpresa;
import java.util.Scanner;

/**
 * Nóminas — resuelto.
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
        Empleado[] plantilla;
        String tipo, nombre, mayorNombre;
        int cantidad, indice, horas;
        double total, mayorSalario, salarioActual, sueldo, precioHora, ventas, comision;
        total = 0;
        mayorSalario = -1;
        mayorNombre = "";

        cantidad = teclado.nextInt();
        plantilla = new Empleado[cantidad];

        indice = 0;
        while (indice < cantidad) {
            tipo = teclado.next();
            nombre = teclado.next();
            if (tipo.equals("F")) {
                sueldo = teclado.nextDouble();
                plantilla[indice] = new Fijo(nombre, sueldo);
            } else if (tipo.equals("H")) {
                horas = teclado.nextInt();
                precioHora = teclado.nextDouble();
                plantilla[indice] = new PorHoras(nombre, horas, precioHora);
            } else {
                ventas = teclado.nextDouble();
                comision = teclado.nextDouble();
                plantilla[indice] = new Comercial(nombre, ventas, comision);
            }
            indice++;
        }

        indice = 0;
        while (indice < cantidad) {
            salarioActual = plantilla[indice].salario();
            System.out.printf("%s (%s): %.2f €%n", plantilla[indice].getNombre(),
                    plantilla[indice].tipo(), salarioActual);
            total = total + salarioActual;
            if (salarioActual > mayorSalario) {
                mayorSalario = salarioActual;
                mayorNombre = plantilla[indice].getNombre();
            }
            indice++;
        }
        System.out.printf("Total: %.2f €%n", total);
        System.out.println("Mayor salario: " + mayorNombre);
    }
}
