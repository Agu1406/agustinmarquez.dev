package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo double celsiusAFahrenheit, que reciba grados Celsius y devuelva los
 * Fahrenheit (celsius * 9 / 5 + 32). En main lee los grados e imprime el resultado.
 *
 * SOLUCIÓN: El metodo solo calcula y devuelve; main lee el dato y decide como mostrarlo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E26_RetornaDoubleConversion_Resuelto {
    public static double celsiusAFahrenheit(double celsius) {
        return celsius * 9 / 5 + 32;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double celsius;
        double fahrenheit;
        System.out.print("Grados Celsius: ");
        celsius = teclado.nextDouble();
        fahrenheit = celsiusAFahrenheit(celsius);
        System.out.println("Fahrenheit: " + fahrenheit);
    }
}
