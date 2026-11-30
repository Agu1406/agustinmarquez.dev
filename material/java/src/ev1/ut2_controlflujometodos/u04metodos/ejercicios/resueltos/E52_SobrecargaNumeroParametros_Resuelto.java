package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea dos versiones del metodo int sumar: una con dos enteros y otra con tres. En main
 * lee tres numeros y llama a las dos.
 *
 * SOLUCIÓN: La firma incluye el numero de parametros, asi que sumar(a, b) y sumar(a, b, c)
 * conviven sin problema.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E52_SobrecargaNumeroParametros_Resuelto {
    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static int sumar(int primero, int segundo, int tercero) {
        return primero + segundo + tercero;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero;
        int segundo;
        int tercero;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        System.out.print("Tercer numero: ");
        tercero = teclado.nextInt();
        System.out.println("Suma de dos: " + sumar(primero, segundo));
        System.out.println("Suma de tres: " + sumar(primero, segundo, tercero));
    }
}
