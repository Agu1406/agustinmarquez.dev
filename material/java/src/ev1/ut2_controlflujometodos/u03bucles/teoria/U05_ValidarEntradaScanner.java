package ev1.ut2_controlflujometodos.u03bucles.teoria;

import java.util.Scanner;

/**
 * Validacion de entrada con {@code Scanner}: enteros, doubles y bucle hasta dato valido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_ValidarEntradaScanner {

    public static void main(String[] args) {
        Scanner teclado;
        int edad;
        double precio;
        String lineaLimpia;
        boolean edadValida;

        teclado = new Scanner(System.in);

        System.out.println("\nBloque 1: hasNextInt y rango de edad");
        edadValida = false;
        while (!edadValida) {
            System.out.print("Edad (0-120): ");
            if (teclado.hasNextInt()) {
                edad = teclado.nextInt();
                if (edad >= 0 && edad <= 120) {
                    System.out.println("Edad aceptada: " + edad);
                    edadValida = true;
                } else {
                    System.out.println("Fuera de rango");
                }
            } else {
                System.out.println("No es un entero");
                lineaLimpia = teclado.nextLine();
            }
        }

        System.out.println("\nBloque 2: hasNextDouble para precio");
        System.out.print("Precio: ");
        if (teclado.hasNextDouble()) {
            precio = teclado.nextDouble();
            System.out.println("Precio leido: " + precio);
        } else {
            System.out.println("Precio no valido");
            teclado.nextLine();
        }

        System.out.println("\nBloque 3: nextLine limpia tras error (simulado)");
        System.out.print("Escribe la palabra SI: ");
        lineaLimpia = teclado.nextLine();
        while (!lineaLimpia.equals("SI")) {
            System.out.println("No coincide, prueba otra vez");
            System.out.print("Escribe la palabra SI: ");
            lineaLimpia = teclado.nextLine();
        }
        System.out.println("Correcto");
    }
}
