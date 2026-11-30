package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int sumar, con dos enteros. En main lee un numero y llama a sumar con
 * expresiones como argumentos: sumar(numero + 1, 10) y sumar(2 * 3, sumar(1, 1)). Imprime ambos
 * resultados.
 *
 * SOLUCIÓN: Un argumento puede ser una variable, una expresion o incluso otra llamada a metodo: se
 * evalua antes de entrar al metodo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E36_ArgumentoExpresion_Resuelto {
    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        System.out.println("sumar(numero + 1, 10) = " + sumar(numero + 1, 10));
        System.out.println("sumar(2 * 3, sumar(1, 1)) = " + sumar(2 * 3, sumar(1, 1)));
    }
}
