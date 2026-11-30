package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int doble, que reciba un entero y devuelva su doble. En main lee un
 * numero e imprime El doble es: llamando al metodo dentro del println.
 *
 * SOLUCIÓN: El valor devuelto se puede usar directamente dentro de una expresion, sin guardarlo
 * antes en una variable.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_DobleEnPrintln_Resuelto {
    public static int doble(int numero) {
        return numero * 2;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        System.out.println("El doble es: " + doble(numero));
    }
}
