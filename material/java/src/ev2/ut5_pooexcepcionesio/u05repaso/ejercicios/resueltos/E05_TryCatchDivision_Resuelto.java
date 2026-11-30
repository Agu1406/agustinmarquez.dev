package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Lee dos numeros enteros como texto y dividelos. Controla con try-catch tanto el
 * texto que no es un numero (NumberFormatException) como la division entre cero
 * (ArithmeticException), con un mensaje distinto para cada caso.
 *
 * SOLUCIÓN:Integer.parseInt lanza NumberFormatException si el texto no es entero y la division
 * entera entre cero lanza ArithmeticException. Dos bloques catch separados permiten un mensaje
 * especifico para cada error.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_TryCatchDivision_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String textoDividendo;
        String textoDivisor;
        int dividendo;
        int divisor;
        int cociente;

        System.out.print("Dividendo: ");
        textoDividendo = teclado.nextLine();
        System.out.print("Divisor: ");
        textoDivisor = teclado.nextLine();

        try {
            dividendo = Integer.parseInt(textoDividendo);
            divisor = Integer.parseInt(textoDivisor);
            cociente = dividendo / divisor;
            System.out.println(dividendo + " / " + divisor + " = " + cociente);
        } catch (NumberFormatException error) {
            System.out.println("Alguno de los datos no es un numero entero");
        } catch (ArithmeticException error) {
            System.out.println("No se puede dividir entre cero");
        }
    }
}
