package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int factorial, que reciba un entero mayor o igual que 0 y devuelva su
 * factorial con un for. En main lee el numero.
 *
 * SOLUCIÓN: El acumulador empieza en 1 y se multiplica por cada valor de 2 a n. El factorial de 0
 * es 1.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E48_ConForFactorial_Resuelto {
    public static int factorial(int n) {
        int resultado;
        int factor;
        resultado = 1;
        for (factor = 2; factor <= n; factor++) {
            resultado = resultado * factor;
        }
        return resultado;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        System.out.println(numero + "! = " + factorial(numero));
    }
}
