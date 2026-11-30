package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void intercambiar, que reciba dos enteros y los intercambie con una
 * variable auxiliar, imprimiendolos dentro del metodo. En main lee dos enteros, llama al metodo e
 * imprime las variables despues. Explica por que no cambian.
 *
 * SOLUCIÓN: Los parametros son copias. El intercambio solo afecta a las variables locales del
 * metodo, no a las de main.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E40_IntercambioSinEfecto_Resuelto {
    public static void intercambiar(int primero, int segundo) {
        int auxiliar;
        auxiliar = primero;
        primero = segundo;
        segundo = auxiliar;
        System.out.println("Dentro: " + primero + " y " + segundo);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero;
        int segundo;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        intercambiar(primero, segundo);
        System.out.println("Fuera: " + primero + " y " + segundo);
    }
}
