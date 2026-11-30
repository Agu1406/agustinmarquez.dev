package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea dos versiones del metodo valorAbsoluto: una para int y otra para double, sin usar
 * Math.abs. En main lee un entero y un decimal y llama a ambas.
 *
 * SOLUCIÓN: Si el numero es negativo se devuelve cambiado de signo. Cada version trabaja con su
 * tipo y devuelve el mismo tipo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E56_SobrecargaValorAbsoluto_Resuelto {
    public static int valorAbsoluto(int numero) {
        if (numero < 0) {
            return -numero;
        }
        return numero;
    }

    public static double valorAbsoluto(double numero) {
        if (numero < 0) {
            return -numero;
        }
        return numero;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int entero;
        double decimal;
        System.out.print("Entero: ");
        entero = teclado.nextInt();
        System.out.print("Decimal: ");
        decimal = teclado.nextDouble();
        System.out.println("Absoluto entero: " + valorAbsoluto(entero));
        System.out.println("Absoluto decimal: " + valorAbsoluto(decimal));
    }
}
